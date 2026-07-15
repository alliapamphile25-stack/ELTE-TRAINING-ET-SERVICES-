/* ============================================
   Configuration globale du site ETS
   Modifiez ces valeurs pour personnaliser le site
   ============================================ */
const ETS_CONFIG = {
  entreprise: "ELTE TRAINING ET SERVICES (ETS)",
  sigle: "ETS",
  agrement: "Agréé par le FDFP",
  telephone: "+225 07 00 00 00 00",       // TODO: remplacer par le numéro réel
  whatsapp: "22507000000",                 // TODO: remplacer par le numéro WhatsApp réel (format international sans +)
  email: "contact@ets-formation.ci",       // TODO: remplacer par l'email réel
  adresse: "Abidjan, Côte d'Ivoire",
  facebook: "#",
  linkedin: "#",
  instagram: "#",
  whatsappMessage: "Bonjour ETS, je souhaite avoir des informations sur vos formations."
};

function waLink(message){
  const msg = encodeURIComponent(message || ETS_CONFIG.whatsappMessage);
  return `https://wa.me/${ETS_CONFIG.whatsapp}?text=${msg}`;
}
