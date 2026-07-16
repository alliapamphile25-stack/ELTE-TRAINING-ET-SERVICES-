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

-- ------------------------------------------------------------
-- Création de l'administrateur : à faire manuellement dans
-- Supabase Dashboard > Authentication > Users > Add user
-- (email + mot de passe). C'est ce compte qui se connectera
-- sur admin.html.
-- ------------------------------------------------------------
