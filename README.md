# Site web ELTE TRAINING ET SERVICES (ETS)

Site vitrine + boutique de formations + espace apprenant (bêta) + back-office CRM, en HTML/CSS/JS statique (aucune dépendance de build).

## Structure

```
ets-website/
  index.html              Accueil
  entreprise.html         À propos (missions, vision, objectifs, stratégies, perspectives)
  formations.html         Catalogue de formations (filtrable par pôle)
  formation-detail.html   Fiche formation + formulaire d'inscription (?id=<slug>)
  entreprises.html        Offres B2B + méthodologie + projet phare FTTH + devis
  elearning.html          Espace apprenant (connexion par email, démo)
  blog.html / article.html  Actualités
  contact.html            Formulaire de contact + WhatsApp
  admin.html              Back-office CRM (démo locale par défaut, ou connexion Supabase réelle)
  brochure.html           Brochure imprimable (bouton "Télécharger en PDF" = impression navigateur)
  assets/css/style.css    Design system (bleu marine + or)
  assets/js/config.js     Coordonnées et numéro WhatsApp à personnaliser
  assets/js/supabase-client.js  Identifiants du backend Supabase (vides = mode démo)
  assets/js/store.js      Accès aux données : Supabase si configuré, sinon localStorage
  assets/js/formations-data.js  Catalogue des formations
  assets/js/blog-data.js  Articles de blog
  supabase-schema.sql     Script SQL à exécuter dans Supabase pour créer les tables
```

## Lancer le site en local

```
npx serve .
```
ou ouvrez `index.html` avec l'extension Live Server de votre éditeur.

## Personnalisation rapide

Modifiez uniquement **`assets/js/config.js`** :
- `telephone`, `whatsapp` (numéro sans le +), `email`, `adresse`
- Le bouton WhatsApp flottant et tous les liens `data-wa` se mettent à jour automatiquement.

Le catalogue de formations se modifie dans `assets/js/formations-data.js` (ajouter/retirer un objet formation).

## Ce qui fonctionne réellement aujourd'hui

- Navigation complète, design responsive (mobile/tablette/desktop), menu mobile.
- Catalogue de formations filtrable, fiches détaillées générées dynamiquement.
- Formulaires (inscription, devis, contact, newsletter) : validés, stockés et consultables immédiatement dans le back-office (`admin.html`), avec lien WhatsApp pré-rempli après inscription.
- Back-office avec KPIs (nombre d'inscriptions, revenu potentiel, formations les plus demandées, clients uniques) calculés à partir des données réelles saisies sur le site.
- Espace apprenant : connexion par email retrouve les formations auxquelles cet email s'est inscrit.
- **Backend partagé prêt à activer (Supabase)** : base de données réelle + authentification admin, décrit ci-dessous.

## Deux modes de fonctionnement

Le site détecte automatiquement s'il doit fonctionner en **mode démo** ou en **mode production** :

| | Mode démo (par défaut, sans rien faire) | Mode production (après connexion Supabase) |
|---|---|---|
| Stockage des formulaires | localStorage du navigateur du visiteur | Base de données Supabase partagée |
| Visible par qui | Uniquement sur l'appareil qui a rempli le formulaire | Vous et votre équipe, depuis n'importe où |
| Accès admin | Code local `ets2026` (visible dans le code, non sécurisé) | Email + mot de passe réel (Supabase Auth) |
| Coût | Gratuit | Gratuit jusqu'à un usage confortable (plan gratuit Supabase) |

Aucune donnée n'est perdue en passant de l'un à l'autre — c'est juste une question de configuration.

## Activer le vrai backend (Supabase) — environ 10 minutes

1. Créez un compte gratuit sur **https://supabase.com** et créez un nouveau projet (choisissez une région proche, ex. Europe).
2. Dans le projet, allez dans **SQL Editor > New query**, collez tout le contenu du fichier [`supabase-schema.sql`](supabase-schema.sql) fourni à la racine du site, puis exécutez-le. Cela crée les tables `inscriptions`, `devis`, `contacts`, `newsletter`, les règles de sécurité, et la fonction utilisée par l'espace apprenant.
3. Allez dans **Project Settings > API** : copiez la **Project URL** et la clé **anon public**.
4. Ouvrez [`assets/js/supabase-client.js`](assets/js/supabase-client.js) et collez ces deux valeurs dans `SUPABASE_URL` et `SUPABASE_ANON_KEY`.
5. Allez dans **Authentication > Users > Add user**, créez votre compte administrateur (email + mot de passe) — c'est ce compte qui se connectera sur `admin.html`.
6. Republiez/rechargez le site : `admin.html` bascule automatiquement sur une vraie connexion email/mot de passe, et tous les formulaires écrivent dans Supabase au lieu du localStorage.

### Sécurité mise en place

- N'importe quel visiteur peut **envoyer** un formulaire (comportement normal d'un site public).
- Seul un compte connecté via Supabase Auth peut **lire** la liste complète des inscriptions/devis/contacts dans `admin.html`.
- L'espace apprenant ne peut jamais lire la liste complète : une fonction dédiée (`get_inscriptions_by_email`) ne renvoie que les formations liées à l'email que le visiteur saisit lui-même.
- La clé "anon public" est faite pour être visible côté navigateur — ce n'est pas une clé secrète, la sécurité vient des règles ci-dessus (Row Level Security), déjà configurées dans `supabase-schema.sql`.

### Ce qui reste à brancher au-delà (non inclus)

| Besoin | Solution recommandée |
|---|---|
| Emails automatiques (confirmation, relance) | Resend, SendGrid, ou une Supabase Edge Function |
| Paiement en ligne (Côte d'Ivoire) | CinetPay ou PayDunya (Mobile Money, carte) |
| Génération de factures | Une Supabase Edge Function + une librairie PDF |

## Prochaines étapes suggérées

1. Remplacer les coordonnées placeholder dans `config.js` (téléphone, WhatsApp, email).
2. Ajouter vos vraies photos/logo (actuellement icônes emoji en placeholder).
3. Suivre le guide Supabase ci-dessus pour un CRM réellement partagé.
4. Héberger sur Netlify, Vercel ou un hébergement classique (le site est 100% statique, donc très simple et peu coûteux à héberger).
