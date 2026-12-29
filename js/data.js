/* data.js — the ONLY file that touches localStorage.
   Every screen talks to the app through DB.list / get / create / update / remove,
   so the storage can later be replaced by a REST API without touching the screens. */
const DB_KEY = 'bazaarhub_db_v1';

const DB = {
  _d: null,

  _load(){
    if (this._d) return this._d;
    try { this._d = JSON.parse(localStorage.getItem(DB_KEY)); } catch(e){ this._d = null; }
    if (!this._d || !this._d.meta) {
      this._d = JSON.parse(JSON.stringify(window.SEED || { meta:{seq:1000} }));
      this._save();
    }
    return this._d;
  },

  _save(){
    try { localStorage.setItem(DB_KEY, JSON.stringify(this._d)); }
    catch(e){ if (window.UI) UI.toast('Could not save: browser storage is full.', 'err'); }
  },

  /* Read */
  list(m){ return (this._load()[m] || []).slice(); },
  get(m, id){ return this.list(m).find(r => String(r.id) === String(id)) || null; },
  count(m){ return this.list(m).length; },

  /* Write */
  create(m, rec){
    const d = this._load(), now = new Date().toISOString();
    const row = Object.assign({ id: ++d.meta.seq, createdAt: now, updatedAt: now }, rec);
    (d[m] = d[m] || []).push(row);
    this._save(); this.audit(m, 'created', row.id, '');
    return row;
  },

  update(m, id, patch){
    const row = this.get(m, id);
    if (!row) return null;
    Object.assign(row, patch, { updatedAt: new Date().toISOString() });
    this._save(); this.audit(m, 'updated', id, '');
    return row;
  },

  remove(m, id){
    const d = this._load();
    const i = (d[m] || []).findIndex(r => String(r.id) === String(id));
    if (i > -1) { d[m].splice(i, 1); this._save(); this.audit(m, 'deleted', id, ''); }
  },

  /* Audit log: written automatically on every change, never edited by screens */
  audit(module, action, recordId, detail){
    const d = this._load();
    (d.auditLog = d.auditLog || []).push({
      id: ++d.meta.seq,
      at: new Date().toISOString(),
      user: sessionStorage.getItem('bh_user') || 'Demo admin',
      module: module, action: action, recordId: recordId, detail: detail || ''
    });
    this._save();
  },

  /* Whole-database export / import (JSON) */
  exportAll(){ return JSON.stringify(this._load(), null, 2); },
  importAll(text){
    const parsed = JSON.parse(text);
    if (!parsed || !parsed.meta) throw new Error('Not a BazaarHub export file');
    localStorage.setItem(DB_KEY, JSON.stringify(parsed));
    this._d = null;
  },
  resetDemo(){ localStorage.removeItem(DB_KEY); this._d = null; },

  /* Business rule helper: keep stock correct after every order.
     delta is negative when an order is placed, positive when it is cancelled. */
  adjustStock(variantId, delta){
    const row = this.list('inventory').find(r => String(r.variantId) === String(variantId));
    if (row) this.update('inventory', row.id, { stock: Math.max(0, Number(row.stock) + delta) });
  }
};

window.DB = DB;