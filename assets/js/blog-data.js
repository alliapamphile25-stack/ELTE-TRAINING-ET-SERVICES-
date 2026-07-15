const ARTICLES = [
  {
    id: "pourquoi-former-vos-equipes",
    titre: "Pourquoi la formation continue est un investissement, pas une dépense",
    date: "2026-06-02",
    auteur: "Équipe ETS",
    categorie: "Performance entreprise",
    resume: "Les entreprises qui investissent dans la formation de leurs équipes affichent une meilleure productivité et une plus forte fidélisation des talents.",
    contenu: [
      "Beaucoup d'organisations considèrent encore la formation comme une charge à réduire en période difficile. Pourtant, les entreprises qui maintiennent un effort de formation continue observent des résultats concrets : une meilleure maîtrise des outils, une réduction des erreurs opérationnelles et une plus grande capacité d'adaptation face aux évolutions du marché.",
      "Chez ETS, nous constatons que les organisations qui structurent un plan de formation annuel — plutôt que de former ponctuellement en réaction à un problème — obtiennent des gains de productivité mesurables sur 12 à 18 mois.",
      "La clé n'est pas de former beaucoup, mais de former juste : diagnostiquer précisément les écarts de compétences, cibler les bons collaborateurs et mesurer l'impact après la formation. C'est exactement l'approche que nous déployons à travers notre méthodologie en 4 étapes."
    ]
  },
  {
    id: "metiers-fibre-optique-cote-ivoire",
    titre: "Fibre optique : un secteur en pleine expansion en Côte d'Ivoire",
    date: "2026-05-18",
    auteur: "Équipe ETS",
    categorie: "Transformation digitale",
    resume: "Le déploiement du très haut débit crée une forte demande de techniciens qualifiés. Retour sur notre programme de formation FTTH avec l'Agence Emploi Jeunes.",
    contenu: [
      "La Côte d'Ivoire poursuit son déploiement de la fibre optique jusqu'à l'abonné (FTTH), porté par les opérateurs télécoms et les politiques publiques de digitalisation. Cette dynamique crée une forte demande de techniciens capables de tirer, souder et raccorder les réseaux de nouvelle génération.",
      "Dans ce contexte, ETS a conçu, en partenariat avec l'Agence Emploi Jeunes, un programme de formation intensif combinant théorie et pratique terrain. Les apprenants sont formés aux techniques de raccordement, aux mesures optiques et aux normes de sécurité, avec un objectif clair : une insertion professionnelle rapide et durable.",
      "Ce type de partenariat illustre notre conviction : la formation professionnelle doit être connectée aux besoins réels du marché de l'emploi, pas seulement théorique."
    ]
  },
  {
    id: "leadership-post-covid",
    titre: "5 compétences de leadership à développer en 2026",
    date: "2026-04-10",
    auteur: "Équipe ETS",
    categorie: "Leadership & management",
    resume: "Communication, gestion du changement, intelligence émotionnelle : les compétences managériales attendues évoluent. Voici ce que nous observons sur le terrain.",
    contenu: [
      "Nos formateurs en leadership constatent une évolution nette des attentes des entreprises envers leurs managers : au-delà de l'expertise technique, ce sont des compétences comportementales qui font la différence.",
      "Cinq compétences reviennent systématiquement dans les diagnostics que nous réalisons : la communication managériale claire, la gestion du changement, l'intelligence émotionnelle, la délégation efficace et la capacité à fédérer une équipe autour d'objectifs communs.",
      "Notre programme Leadership et management d'équipe a été conçu pour travailler concrètement ces cinq axes, à travers des mises en situation et des ateliers pratiques plutôt que de la théorie descendante."
    ]
  }
];
function getArticleById(id){ return ARTICLES.find(a => a.id === id); }
function formatDate(d){
  return new Date(d).toLocaleDateString('fr-FR', { day:'numeric', month:'long', year:'numeric' });
}
