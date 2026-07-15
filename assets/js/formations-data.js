/* ============================================
   Catalogue des formations ETS
   4 pôles : technique, digital, performance, communication
   ============================================ */
const FORMATIONS = [
  {
    id: "btp-conduite-chantier",
    pole: "technique",
    poleLabel: "Technique & Infrastructure",
    icon: "🔧",
    titre: "Conduite et gestion de chantiers BTP",
    resume: "Maîtriser la planification, le suivi qualité et la sécurité sur les chantiers de construction.",
    objectifs: [
      "Planifier et organiser un chantier de A à Z",
      "Appliquer les normes de sécurité et de qualité",
      "Piloter les équipes et sous-traitants",
      "Maîtriser les outils de suivi de chantier"
    ],
    public: "Chefs de chantier, conducteurs de travaux, techniciens BTP",
    duree: "5 jours (35h)",
    mode: "Présentiel",
    prix: 250000,
    programme: [
      "Fondamentaux de la gestion de projet BTP",
      "Planification et ordonnancement (Gantt, PERT)",
      "Sécurité et prévention des risques sur chantier",
      "Gestion des ressources humaines et matérielles",
      "Contrôle qualité et réception des travaux"
    ]
  },
  {
    id: "logistique-transport",
    pole: "technique",
    poleLabel: "Technique & Infrastructure",
    icon: "🔧",
    titre: "Gestion logistique et transport",
    resume: "Optimiser les flux, les stocks et le transport de marchandises pour réduire les coûts.",
    objectifs: [
      "Organiser une chaîne logistique efficace",
      "Optimiser la gestion des stocks et entrepôts",
      "Planifier des tournées de transport rentables",
      "Utiliser des indicateurs de performance logistique"
    ],
    public: "Responsables logistique, agents de transit, gestionnaires de flotte",
    duree: "4 jours (28h)",
    mode: "Présentiel ou distanciel",
    prix: 220000,
    programme: [
      "Introduction à la supply chain",
      "Gestion des stocks et entreposage",
      "Organisation du transport de marchandises",
      "Outils digitaux de suivi logistique",
      "Étude de cas et mise en situation"
    ]
  },
  {
    id: "cybersecurite-fondamentaux",
    pole: "digital",
    poleLabel: "Transformation Digitale",
    icon: "💻",
    titre: "Cybersécurité : fondamentaux et bonnes pratiques",
    resume: "Comprendre les menaces numériques et protéger les systèmes d'information de l'entreprise.",
    objectifs: [
      "Identifier les principales menaces informatiques",
      "Mettre en place des politiques de sécurité",
      "Sécuriser les postes de travail et réseaux",
      "Réagir efficacement en cas d'incident"
    ],
    public: "Administrateurs systèmes, responsables IT, DSI",
    duree: "5 jours (35h)",
    mode: "Présentiel ou distanciel",
    prix: 300000,
    programme: [
      "Panorama des cybermenaces actuelles",
      "Sécurisation des réseaux et postes de travail",
      "Gestion des accès et des mots de passe",
      "Politique de sécurité et sensibilisation des équipes",
      "Gestion de crise et réponse aux incidents"
    ]
  },
  {
    id: "fibre-optique-ftth",
    pole: "digital",
    poleLabel: "Transformation Digitale",
    icon: "💻",
    titre: "Métiers de la fibre optique (FTTH)",
    resume: "Formation métier complète : déploiement, raccordement et maintenance des réseaux FTTH.",
    badge: "Formation phare",
    objectifs: [
      "Comprendre l'architecture d'un réseau FTTH",
      "Réaliser le tirage et le raccordement de fibre",
      "Effectuer les tests et mesures optiques",
      "Respecter les normes de sécurité sur les chantiers télécoms"
    ],
    public: "Jeunes en insertion professionnelle, techniciens télécoms",
    duree: "10 jours (70h)",
    mode: "Présentiel + pratique terrain",
    prix: 350000,
    programme: [
      "Principes de la fibre optique et architecture FTTH",
      "Techniques de tirage et de soudure de fibre",
      "Raccordement abonné et mise en service",
      "Mesures et tests (réflectométrie, photométrie)",
      "Sécurité et certification pratique"
    ]
  },
  {
    id: "reseaux-informatiques",
    pole: "digital",
    poleLabel: "Transformation Digitale",
    icon: "💻",
    titre: "Administration des réseaux informatiques",
    resume: "Concevoir, déployer et administrer des réseaux d'entreprise fiables et sécurisés.",
    objectifs: [
      "Concevoir une architecture réseau adaptée",
      "Configurer routeurs, switchs et pare-feux",
      "Superviser et dépanner un réseau d'entreprise",
      "Maîtriser les protocoles réseau essentiels"
    ],
    public: "Techniciens informatiques, administrateurs réseau",
    duree: "6 jours (42h)",
    mode: "Présentiel",
    prix: 280000,
    programme: [
      "Architecture et protocoles réseau (TCP/IP)",
      "Configuration des équipements actifs",
      "Sécurisation du réseau d'entreprise",
      "Supervision et résolution d'incidents",
      "Projet pratique de déploiement"
    ]
  },
  {
    id: "comptabilite-gestion",
    pole: "performance",
    poleLabel: "Performance Entreprise",
    icon: "📊",
    titre: "Comptabilité générale et gestion financière",
    resume: "Acquérir les bases solides de la comptabilité et du pilotage financier d'une organisation.",
    objectifs: [
      "Maîtriser les principes comptables SYSCOHADA",
      "Établir et lire les états financiers",
      "Suivre la trésorerie et le budget",
      "Analyser la performance financière"
    ],
    public: "Comptables, gestionnaires, entrepreneurs",
    duree: "6 jours (42h)",
    mode: "Présentiel ou distanciel",
    prix: 260000,
    programme: [
      "Principes fondamentaux de la comptabilité",
      "Normes SYSCOHADA révisé",
      "Élaboration des états financiers",
      "Gestion budgétaire et trésorerie",
      "Analyse financière et tableaux de bord"
    ]
  },
  {
    id: "leadership-management",
    pole: "performance",
    poleLabel: "Performance Entreprise",
    icon: "📊",
    titre: "Leadership et management d'équipe",
    resume: "Développer son leadership et mobiliser efficacement ses équipes vers la performance.",
    objectifs: [
      "Adopter une posture de leader inspirant",
      "Motiver et fédérer une équipe",
      "Gérer les conflits et la performance",
      "Conduire le changement organisationnel"
    ],
    public: "Managers, chefs de service, dirigeants",
    duree: "3 jours (21h)",
    mode: "Présentiel",
    prix: 200000,
    programme: [
      "Les fondamentaux du leadership",
      "Communication managériale",
      "Gestion des conflits et cohésion d'équipe",
      "Pilotage de la performance individuelle",
      "Conduite du changement"
    ]
  },
  {
    id: "marketing-digital",
    pole: "performance",
    poleLabel: "Performance Entreprise",
    icon: "📊",
    titre: "Marketing digital et stratégie commerciale",
    resume: "Élaborer une stratégie marketing digitale efficace pour développer son activité.",
    objectifs: [
      "Construire une stratégie marketing digitale",
      "Utiliser les réseaux sociaux pour développer sa marque",
      "Mettre en place des campagnes publicitaires en ligne",
      "Mesurer le retour sur investissement"
    ],
    public: "Chargés de marketing, commerciaux, entrepreneurs",
    duree: "4 jours (28h)",
    mode: "Présentiel ou distanciel",
    prix: 230000,
    programme: [
      "Fondamentaux du marketing digital",
      "Stratégie de contenu et réseaux sociaux",
      "Publicité en ligne (Meta, Google Ads)",
      "E-mailing et fidélisation client",
      "Analyse de performance et KPIs"
    ]
  },
  {
    id: "anglais-professionnel",
    pole: "communication",
    poleLabel: "Communication",
    icon: "🌍",
    titre: "Anglais professionnel des affaires",
    resume: "Communiquer avec aisance en anglais dans un contexte professionnel et international.",
    objectifs: [
      "Communiquer à l'oral en contexte professionnel",
      "Rédiger emails et documents professionnels",
      "Conduire des réunions et négociations en anglais",
      "Renforcer la confiance à l'oral"
    ],
    public: "Cadres, assistants, personnel en contact avec l'international",
    duree: "8 semaines (2h/semaine)",
    mode: "Présentiel ou distanciel",
    prix: 180000,
    programme: [
      "Vocabulaire professionnel et business English",
      "Rédaction d'emails et de rapports",
      "Prise de parole en réunion",
      "Négociation et présentation en anglais",
      "Mises en situation professionnelles"
    ]
  },
  {
    id: "soft-skills",
    pole: "communication",
    poleLabel: "Communication",
    icon: "🌍",
    titre: "Soft skills & communication professionnelle",
    resume: "Renforcer les compétences comportementales clés pour réussir en entreprise.",
    objectifs: [
      "Améliorer sa communication interpersonnelle",
      "Développer son intelligence émotionnelle",
      "Gérer son temps et ses priorités",
      "Travailler efficacement en équipe"
    ],
    public: "Tout collaborateur souhaitant renforcer son savoir-être",
    duree: "3 jours (21h)",
    mode: "Présentiel",
    prix: 160000,
    programme: [
      "Communication interpersonnelle efficace",
      "Gestion du stress et des émotions",
      "Organisation et gestion du temps",
      "Travail collaboratif et esprit d'équipe",
      "Ateliers pratiques et jeux de rôle"
    ]
  }
];

function formatPrix(p){
  return p.toLocaleString('fr-FR') + ' FCFA';
}
function getFormationById(id){
  return FORMATIONS.find(f => f.id === id);
}
