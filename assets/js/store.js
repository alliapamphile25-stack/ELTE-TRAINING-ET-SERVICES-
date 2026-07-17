/* ============================================
   Accès aux données ETS (inscriptions / devis / contacts / newsletter)
   ------------------------------------------------
   Mode hybride :
   - Si Supabase est configuré (assets/js/supabase-client.js), les
     données sont écrites/lues dans une vraie base partagée.
   - Sinon, tout fonctionne en localStorage (démo locale, tel que
     livré par défaut) — aucune configuration requise pour tester.

   Toutes les méthodes sont asynchrones (retournent une Promise)
   afin que le même code fonctionne dans les deux modes.
   ============================================ */
const ETS_STORE = {
  KEYS: { INSCRIPTIONS: 'ets_inscriptions', DEVIS: 'ets_devis', NEWSLETTER: 'ets_newsletter', CONTACTS: 'ets_contacts', FORMATIONS: 'ets_formations' },

  _get(key){
    try{ return JSON.parse(localStorage.getItem(key)) || []; }catch(e){ return []; }
  },
  _save(key, arr){ localStorage.setItem(key, JSON.stringify(arr)); },
  get _supa(){ return typeof supabaseClient !== 'undefined' ? supabaseClient : null; },

  // -------- mapping camelCase (app) <-> snake_case (Supabase) --------
  _toDbInscription(d){
    return { formation_id: d.formationId, formation_titre: d.formationTitre, prix: d.prix, nom: d.nom, email: d.email, telephone: d.telephone, entreprise: d.entreprise, message: d.message, statut: 'nouveau' };
  },
  _fromDbInscription(r){
    return { id: r.id, date: r.created_at, statut: r.statut, formationId: r.formation_id, formationTitre: r.formation_titre, prix: r.prix, nom: r.nom, email: r.email, telephone: r.telephone, entreprise: r.entreprise, message: r.message };
  },
  _toDbDevis(d){
    return { entreprise: d.entreprise, contact: d.contact, email: d.email, telephone: d.telephone, domaine: d.domaine, besoin: d.besoin, statut: 'en attente' };
  },
  _fromDbDevis(r){
    return { id: r.id, date: r.created_at, statut: r.statut, entreprise: r.entreprise, contact: r.contact, email: r.email, telephone: r.telephone, domaine: r.domaine, besoin: r.besoin };
  },
  _fromDbContact(r){
    return { id: r.id, date: r.created_at, nom: r.nom, email: r.email, sujet: r.sujet, message: r.message };
  },
  _toDbFormation(d){
    return { pole: d.pole, pole_label: d.poleLabel, icon: d.icon, titre: d.titre, resume: d.resume, badge: d.badge || null, objectifs: d.objectifs || [], public_cible: d.public, duree: d.duree, mode: d.mode, prix: d.prix, programme: d.programme || [] };
  },
  _fromDbFormation(r){
    return { id: r.id, pole: r.pole, poleLabel: r.pole_label, icon: r.icon, titre: r.titre, resume: r.resume, badge: r.badge, objectifs: r.objectifs || [], public: r.public_cible, duree: r.duree, mode: r.mode, prix: r.prix, programme: r.programme || [] };
  },
  _slugify(str){
    return (str || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'') || ('formation-' + Date.now());
  },

  async addInscription(data){
    const record = { id: 'INS-' + Date.now(), date: new Date().toISOString(), statut: 'nouveau', ...data };
    if(this._supa){
      const { data: row, error } = await this._supa.from('inscriptions').insert([{ id: record.id, ...this._toDbInscription(data) }]).select().single();
      if(!error) return this._fromDbInscription(row);
      console.error('Supabase (inscriptions) indisponible, sauvegarde locale :', error.message);
    }
    const list = this._get(this.KEYS.INSCRIPTIONS);
    list.unshift(record);
    this._save(this.KEYS.INSCRIPTIONS, list);
    return record;
  },
  async addDevis(data){
    const record = { id: 'DEV-' + Date.now(), date: new Date().toISOString(), statut: 'en attente', ...data };
    if(this._supa){
      const { data: row, error } = await this._supa.from('devis').insert([{ id: record.id, ...this._toDbDevis(data) }]).select().single();
      if(!error) return this._fromDbDevis(row);
      console.error('Supabase (devis) indisponible, sauvegarde locale :', error.message);
    }
    const list = this._get(this.KEYS.DEVIS);
    list.unshift(record);
    this._save(this.KEYS.DEVIS, list);
    return record;
  },
  async addContact(data){
    const record = { id: 'MSG-' + Date.now(), date: new Date().toISOString(), ...data };
    if(this._supa){
      const { data: row, error } = await this._supa.from('contacts').insert([{ id: record.id, nom: data.nom, email: data.email, sujet: data.sujet, message: data.message }]).select().single();
      if(!error) return this._fromDbContact(row);
      console.error('Supabase (contacts) indisponible, sauvegarde locale :', error.message);
    }
    const list = this._get(this.KEYS.CONTACTS);
    list.unshift(record);
    this._save(this.KEYS.CONTACTS, list);
    return record;
  },
  async addNewsletter(email){
    if(this._supa){
      const { error } = await this._supa.from('newsletter').insert([{ email }]);
      if(!error || error.code === '23505') return; // 23505 = déjà inscrit, on ignore
      console.error('Supabase (newsletter) indisponible, sauvegarde locale :', error.message);
    }
    const list = this._get(this.KEYS.NEWSLETTER);
    if(!list.includes(email)) list.unshift(email);
    this._save(this.KEYS.NEWSLETTER, list);
  },

  // -------- lecture (back-office, réservée à un admin connecté côté Supabase) --------
  async getInscriptions(){
    if(this._supa){
      const { data, error } = await this._supa.from('inscriptions').select('*').order('created_at', { ascending: false });
      if(!error) return data.map(r => this._fromDbInscription(r));
    }
    return this._get(this.KEYS.INSCRIPTIONS);
  },
  async getDevis(){
    if(this._supa){
      const { data, error } = await this._supa.from('devis').select('*').order('created_at', { ascending: false });
      if(!error) return data.map(r => this._fromDbDevis(r));
    }
    return this._get(this.KEYS.DEVIS);
  },
  async getContacts(){
    if(this._supa){
      const { data, error } = await this._supa.from('contacts').select('*').order('created_at', { ascending: false });
      if(!error) return data.map(r => this._fromDbContact(r));
    }
    return this._get(this.KEYS.CONTACTS);
  },
  async getNewsletter(){
    if(this._supa){
      const { data, error } = await this._supa.from('newsletter').select('email').order('created_at', { ascending: false });
      if(!error) return data.map(r => r.email);
    }
    return this._get(this.KEYS.NEWSLETTER);
  },

  // -------- back-office : mise à jour du statut d'une inscription --------
  async updateInscriptionStatut(id, statut){
    if(this._supa){
      const { error } = await this._supa.from('inscriptions').update({ statut }).eq('id', id);
      if(!error) return true;
      console.error('Supabase (maj statut) indisponible, mise à jour locale :', error.message);
    }
    const list = this._get(this.KEYS.INSCRIPTIONS);
    const item = list.find(i => i.id === id);
    if(item) item.statut = statut;
    this._save(this.KEYS.INSCRIPTIONS, list);
    return true;
  },

  // -------- catalogue de formations ("services"), éditable depuis le back-office --------
  async getFormations(){
    if(this._supa){
      const { data, error } = await this._supa.from('formations').select('*').order('titre');
      if(!error) return data.map(r => this._fromDbFormation(r));
      console.error('Supabase (formations) indisponible, catalogue local :', error.message);
    }
    let list = this._get(this.KEYS.FORMATIONS);
    if(!list.length){
      list = (typeof FORMATIONS !== 'undefined' ? FORMATIONS : []).map(f => ({ ...f }));
      this._save(this.KEYS.FORMATIONS, list);
    }
    return list;
  },
  async addFormation(data){
    const id = this._slugify(data.titre);
    const record = { id, ...data };
    if(this._supa){
      const { data: row, error } = await this._supa.from('formations').insert([{ id, ...this._toDbFormation(data) }]).select().single();
      if(!error) return this._fromDbFormation(row);
      console.error('Supabase (ajout formation) indisponible, sauvegarde locale :', error.message);
    }
    const list = await this.getFormations();
    list.unshift(record);
    this._save(this.KEYS.FORMATIONS, list);
    return record;
  },
  async updateFormation(id, data){
    if(this._supa){
      const { error } = await this._supa.from('formations').update(this._toDbFormation(data)).eq('id', id);
      if(!error) return true;
      console.error('Supabase (modif formation) indisponible, sauvegarde locale :', error.message);
    }
    const list = await this.getFormations();
    const idx = list.findIndex(f => f.id === id);
    if(idx !== -1) list[idx] = { ...list[idx], ...data, id };
    this._save(this.KEYS.FORMATIONS, list);
    return true;
  },
  async deleteFormation(id){
    if(this._supa){
      const { error } = await this._supa.from('formations').delete().eq('id', id);
      if(!error) return true;
      console.error('Supabase (suppression formation) indisponible, suppression locale :', error.message);
    }
    const list = (await this.getFormations()).filter(f => f.id !== id);
    this._save(this.KEYS.FORMATIONS, list);
    return true;
  },

  // -------- espace apprenant : recherche publique restreinte à un email --------
  async findInscriptionsByEmail(email){
    if(this._supa){
      const { data, error } = await this._supa.rpc('get_inscriptions_by_email', { p_email: email });
      if(!error) return data.map(r => this._fromDbInscription(r));
      console.error('Supabase (RPC) indisponible, recherche locale :', error.message);
    }
    const list = this._get(this.KEYS.INSCRIPTIONS);
    return list.filter(i => (i.email || '').toLowerCase() === (email || '').toLowerCase());
  }
};
