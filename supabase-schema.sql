-- ============================================================
-- ELTE TRAINING ET SERVICES (ETS) — Schéma Supabase
-- À exécuter dans : Supabase Dashboard > SQL Editor > New query
-- ============================================================

create table if not exists inscriptions (
  id text primary key,
  created_at timestamptz default now(),
  formation_id text not null,
  formation_titre text not null,
  prix integer,
  nom text not null,
  email text not null,
  telephone text,
  entreprise text,
  message text,
  statut text default 'nouveau'
);

create table if not exists devis (
  id text primary key,
  created_at timestamptz default now(),
  entreprise text not null,
  contact text not null,
  email text not null,
  telephone text,
  domaine text,
  besoin text,
  statut text default 'en attente'
);

create table if not exists contacts (
  id text primary key,
  created_at timestamptz default now(),
  nom text not null,
  email text not null,
  sujet text,
  message text
);

create table if not exists newsletter (
  email text primary key,
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- Sécurité (Row Level Security)
-- Principe : n'importe quel visiteur peut ENVOYER un formulaire
-- (insert), mais seule une personne connectée en tant qu'admin
-- (Supabase Auth) peut LIRE la liste complète des inscriptions,
-- devis, contacts et newsletter dans le back-office.
-- ------------------------------------------------------------
alter table inscriptions enable row level security;
alter table devis enable row level security;
alter table contacts enable row level security;
alter table newsletter enable row level security;

create policy "public_insert_inscriptions" on inscriptions for insert to anon with check (true);
create policy "public_insert_devis" on devis for insert to anon with check (true);
create policy "public_insert_contacts" on contacts for insert to anon with check (true);
create policy "public_insert_newsletter" on newsletter for insert to anon with check (true);

create policy "admin_read_inscriptions" on inscriptions for select to authenticated using (true);
create policy "admin_read_devis" on devis for select to authenticated using (true);
create policy "admin_read_contacts" on contacts for select to authenticated using (true);
create policy "admin_read_newsletter" on newsletter for select to authenticated using (true);

-- Un admin connecté peut changer le statut d'une inscription
-- (ex: nouveau -> contacté -> confirmé) depuis le back-office.
create policy "admin_update_inscriptions" on inscriptions for update to authenticated using (true) with check (true);

-- ------------------------------------------------------------
-- Fonction dédiée à l'espace apprenant (public) :
-- un visiteur peut retrouver UNIQUEMENT les inscriptions liées
-- à l'email qu'il fournit lui-même — jamais la liste complète.
-- ------------------------------------------------------------
create or replace function get_inscriptions_by_email(p_email text)
returns setof inscriptions
language sql
security definer
set search_path = public
as $$
  select * from inscriptions where lower(email) = lower(p_email);
$$;

grant execute on function get_inscriptions_by_email(text) to anon, authenticated;

-- ============================================================
-- Catalogue des formations ("services") — éditable depuis le
-- back-office (admin.html > onglet Services).
-- Si vous avez déjà exécuté ce script une première fois, ne
-- relancez que ce bloc (tables/policies déjà créées ailleurs
-- généreraient une erreur "already exists").
-- ============================================================
create table if not exists formations (
  id text primary key,
  pole text not null,
  pole_label text not null,
  icon text default '🎓',
  titre text not null,
  resume text,
  badge text,
  objectifs jsonb default '[]',
  public_cible text,
  duree text,
  mode text,
  prix integer,
  programme jsonb default '[]',
  created_at timestamptz default now()
);

alter table formations enable row level security;

-- Le catalogue doit être visible par tous les visiteurs du site.
create policy "public_read_formations" on formations for select to anon, authenticated using (true);
-- Seul un admin connecté peut ajouter/modifier/supprimer un service.
create policy "admin_write_formations" on formations for insert to authenticated with check (true);
create policy "admin_update_formations" on formations for update to authenticated using (true) with check (true);
create policy "admin_delete_formations" on formations for delete to authenticated using (true);

-- Pré-remplit la table avec le catalogue actuel du site, pour ne
-- pas repartir d'une liste vide une fois Supabase connecté.
insert into formations (id, pole, pole_label, icon, titre, resume, badge, objectifs, public_cible, duree, mode, prix, programme) values
('btp-conduite-chantier','technique','Technique & Infrastructure','🔧','Conduite et gestion de chantiers BTP','Maîtriser la planification, le suivi qualité et la sécurité sur les chantiers de construction.',null,
 '["Planifier et organiser un chantier de A à Z","Appliquer les normes de sécurité et de qualité","Piloter les équipes et sous-traitants","Maîtriser les outils de suivi de chantier"]',
 'Chefs de chantier, conducteurs de travaux, techniciens BTP','5 jours (35h)','Présentiel',250000,
 '["Fondamentaux de la gestion de projet BTP","Planification et ordonnancement (Gantt, PERT)","Sécurité et prévention des risques sur chantier","Gestion des ressources humaines et matérielles","Contrôle qualité et réception des travaux"]'),
('logistique-transport','technique','Technique & Infrastructure','🔧','Gestion logistique et transport','Optimiser les flux, les stocks et le transport de marchandises pour réduire les coûts.',null,
 '["Organiser une chaîne logistique efficace","Optimiser la gestion des stocks et entrepôts","Planifier des tournées de transport rentables","Utiliser des indicateurs de performance logistique"]',
 'Responsables logistique, agents de transit, gestionnaires de flotte','4 jours (28h)','Présentiel ou distanciel',220000,
 '["Introduction à la supply chain","Gestion des stocks et entreposage","Organisation du transport de marchandises","Outils digitaux de suivi logistique","Étude de cas et mise en situation"]'),
('cybersecurite-fondamentaux','digital','Transformation Digitale','💻','Cybersécurité : fondamentaux et bonnes pratiques','Comprendre les menaces numériques et protéger les systèmes d''information de l''entreprise.',null,
 '["Identifier les principales menaces informatiques","Mettre en place des politiques de sécurité","Sécuriser les postes de travail et réseaux","Réagir efficacement en cas d''incident"]',
 'Administrateurs systèmes, responsables IT, DSI','5 jours (35h)','Présentiel ou distanciel',300000,
 '["Panorama des cybermenaces actuelles","Sécurisation des réseaux et postes de travail","Gestion des accès et des mots de passe","Politique de sécurité et sensibilisation des équipes","Gestion de crise et réponse aux incidents"]'),
('fibre-optique-ftth','digital','Transformation Digitale','💻','Métiers de la fibre optique (FTTH)','Formation métier complète : déploiement, raccordement et maintenance des réseaux FTTH.','Formation phare',
 '["Comprendre l''architecture d''un réseau FTTH","Réaliser le tirage et le raccordement de fibre","Effectuer les tests et mesures optiques","Respecter les normes de sécurité sur les chantiers télécoms"]',
 'Jeunes en insertion professionnelle, techniciens télécoms','10 jours (70h)','Présentiel + pratique terrain',350000,
 '["Principes de la fibre optique et architecture FTTH","Techniques de tirage et de soudure de fibre","Raccordement abonné et mise en service","Mesures et tests (réflectométrie, photométrie)","Sécurité et certification pratique"]'),
('reseaux-informatiques','digital','Transformation Digitale','💻','Administration des réseaux informatiques','Concevoir, déployer et administrer des réseaux d''entreprise fiables et sécurisés.',null,
 '["Concevoir une architecture réseau adaptée","Configurer routeurs, switchs et pare-feux","Superviser et dépanner un réseau d''entreprise","Maîtriser les protocoles réseau essentiels"]',
 'Techniciens informatiques, administrateurs réseau','6 jours (42h)','Présentiel',280000,
 '["Architecture et protocoles réseau (TCP/IP)","Configuration des équipements actifs","Sécurisation du réseau d''entreprise","Supervision et résolution d''incidents","Projet pratique de déploiement"]'),
('comptabilite-gestion','performance','Performance Entreprise','📊','Comptabilité générale et gestion financière','Acquérir les bases solides de la comptabilité et du pilotage financier d''une organisation.',null,
 '["Maîtriser les principes comptables SYSCOHADA","Établir et lire les états financiers","Suivre la trésorerie et le budget","Analyser la performance financière"]',
 'Comptables, gestionnaires, entrepreneurs','6 jours (42h)','Présentiel ou distanciel',260000,
 '["Principes fondamentaux de la comptabilité","Normes SYSCOHADA révisé","Élaboration des états financiers","Gestion budgétaire et trésorerie","Analyse financière et tableaux de bord"]'),
('leadership-management','performance','Performance Entreprise','📊','Leadership et management d''équipe','Développer son leadership et mobiliser efficacement ses équipes vers la performance.',null,
 '["Adopter une posture de leader inspirant","Motiver et fédérer une équipe","Gérer les conflits et la performance","Conduire le changement organisationnel"]',
 'Managers, chefs de service, dirigeants','3 jours (21h)','Présentiel',200000,
 '["Les fondamentaux du leadership","Communication managériale","Gestion des conflits et cohésion d''équipe","Pilotage de la performance individuelle","Conduite du changement"]'),
('marketing-digital','performance','Performance Entreprise','📊','Marketing digital et stratégie commerciale','Élaborer une stratégie marketing digitale efficace pour développer son activité.',null,
 '["Construire une stratégie marketing digitale","Utiliser les réseaux sociaux pour développer sa marque","Mettre en place des campagnes publicitaires en ligne","Mesurer le retour sur investissement"]',
 'Chargés de marketing, commerciaux, entrepreneurs','4 jours (28h)','Présentiel ou distanciel',230000,
 '["Fondamentaux du marketing digital","Stratégie de contenu et réseaux sociaux","Publicité en ligne (Meta, Google Ads)","E-mailing et fidélisation client","Analyse de performance et KPIs"]'),
('anglais-professionnel','communication','Communication','🌍','Anglais professionnel des affaires','Communiquer avec aisance en anglais dans un contexte professionnel et international.',null,
 '["Communiquer à l''oral en contexte professionnel","Rédiger emails et documents professionnels","Conduire des réunions et négociations en anglais","Renforcer la confiance à l''oral"]',
 'Cadres, assistants, personnel en contact avec l''international','8 semaines (2h/semaine)','Présentiel ou distanciel',180000,
 '["Vocabulaire professionnel et business English","Rédaction d''emails et de rapports","Prise de parole en réunion","Négociation et présentation en anglais","Mises en situation professionnelles"]'),
('soft-skills','communication','Communication','🌍','Soft skills & communication professionnelle','Renforcer les compétences comportementales clés pour réussir en entreprise.',null,
 '["Améliorer sa communication interpersonnelle","Développer son intelligence émotionnelle","Gérer son temps et ses priorités","Travailler efficacement en équipe"]',
 'Tout collaborateur souhaitant renforcer son savoir-être','3 jours (21h)','Présentiel',160000,
 '["Communication interpersonnelle efficace","Gestion du stress et des émotions","Organisation et gestion du temps","Travail collaboratif et esprit d''équipe","Ateliers pratiques et jeux de rôle"]')
on conflict (id) do nothing;

-- ------------------------------------------------------------
-- Création de l'administrateur : à faire manuellement dans
-- Supabase Dashboard > Authentication > Users > Add user
-- (email + mot de passe). C'est ce compte qui se connectera
-- sur admin.html.
-- ------------------------------------------------------------
