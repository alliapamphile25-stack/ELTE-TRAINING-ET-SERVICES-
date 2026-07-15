/* ============================================
   Connexion au backend Supabase (base de données partagée)
   ------------------------------------------------
   Tant que les deux valeurs ci-dessous sont vides, le site
   fonctionne en mode démo (localStorage, données locales au
   navigateur du visiteur). Dès que vous les renseignez, tous
   les formulaires et le back-office utilisent automatiquement
   la vraie base de données partagée.

   Étapes :
   1. Créez un compte gratuit sur https://supabase.com
   2. Créez un projet
   3. Allez dans Project Settings > API : copiez "Project URL"
      et la clé "anon public"
   4. Collez-les ci-dessous
   5. Dans SQL Editor, exécutez le contenu de supabase-schema.sql
   6. Dans Authentication > Users, créez votre compte admin
      (email + mot de passe) : c'est ce compte qui se connecte
      sur admin.html
   ============================================ */
const SUPABASE_URL = "";        // ex: https://xxxxxxxxxxxx.supabase.co
const SUPABASE_ANON_KEY = "";   // clé "anon public"

let supabaseClient = null;
if (SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}
const ETS_BACKEND_READY = !!supabaseClient;
