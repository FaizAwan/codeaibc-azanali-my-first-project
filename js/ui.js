/* ui.js — shared helpers: escaping, money, toasts, modals, form fields, validation. */

const UI = {
  esc(v){
    return String(v == null ? '' : v).replace(/[&<>"']/g, c =>
      ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },

  money(n){ return 'PKR ' + Number(n || 0).toLocaleString('en-PK'); },

  date(v){
    if (!v) return '—';
    const d = new Date(v);
    return isNaN(d) ? '—' : d.toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
  },

  badge(v){
    if (!v) return '—';
    const cls = String(v).toLowerCase().replace(/[^a-z]/g, '');
    return '<span class="badge b-' + cls + '">' + this.esc(v) + '</span>';
  },

  /* Resolve a reference field (e.g. sellerId) into a readable label */
  refText(f, id){
    const r = DB.get(f.ref, id);
    return r ? (r[f.refLabel || 'name'] || ('#' + id)) : '—';
  },

  toast(msg, type){
    let box = document.getElementById('toasts');
    if (!box){ box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
    const t = document.createElement('div');
    t.className = 'toast ' + (type || 'ok');
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(() => t.remove(), 3200);
  },

  /* Accessible modal dialog. Returns { close }. */
  modal(title, bodyHTML, opts){
    opts = opts || {};
    const ov = document.createElement('div');
    ov.className = 'modal-overlay';
    ov.innerHTML =
      '<div class="modal ' + (opts.wide ? 'modal-wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + this.esc(title) + '">' +
      '<div class="modal-head"><h2>' + this.esc(title) + '</h2>' +
      '<button type="button" class="modal-x" aria-label="Close dialog">✕</button></div>' +
      '<div class="modal-body">' + bodyHTML + '</div></div>';
    document.body.appendChild(ov);
    document.body.classList.add('no-scroll');
    const close = () => { ov.remove(); document.body.classList.remove('no-scroll'); };
    ov.addEventListener('click', e => {
      if (e.target === ov || e.target.closest('.modal-x') || e.target.closest('[data-close]')) close();
    });
    const onKey = e => { if (e.key === 'Escape'){ close(); document.removeEventListener('keydown', onKey); } };
    document.addEventListener('keydown', onKey);
    if (opts.onMount) opts.onMount({ el: ov, close: close });
    const first = ov.querySelector('input, select, textarea, button');
    if (first) first.focus();
    return { close: close };
  },

  confirm(title, msg, yesLabel, onYes){
    this.modal(title,
      '<p>' + this.esc(msg) + '</p>' +
      '<div class="form-actions">' +
      '<button type="button" class="btn btn-ghost" data-close>Keep it</button>' +
      '<button type="button" class="btn btn-danger" id="cfYes">' + this.esc(yesLabel || 'Delete') + '</button></div>',
      { onMount: m => { m.el.querySelector('#cfYes').onclick = () => { m.close(); onYes(); }; } });
  },

  /* One form field as HTML. Computed fields (like order total) are not editable. */
  field(f, val){
    if (f.computed) return '';
    const id = 'f_' + f.name;
    let inner = '';
    if (f.type === 'textarea'){
      inner = '<textarea id="' + id + '" name="' + f.name + '" rows="3">' + this.esc(val || '') + '</textarea>';
    } else if (f.type === 'select'){
      inner = '<select id="' + id + '" name="' + f.name + '"><option value="">Choose…</option>' +
        f.options.map(o => '<option ' + (o === val ? 'selected' : '') + '>' + this.esc(o) + '</option>').join('') + '</select>';
    } else if (f.type === 'ref'){
      inner = '<select id="' + id + '" name="' + f.name + '"><option value="">Choose…</option>' +
        DB.list(f.ref).map(o =>
          '<option value="' + o.id + '" ' + (String(o.id) === String(val) ? 'selected' : '') + '>' +
          this.esc(o[f.refLabel || 'name']) + '</option>').join('') + '</select>';
    } else if (f.type === 'checkbox'){
      inner = '<input type="checkbox" id="' + id + '" name="' + f.name + '"' + (val ? ' checked' : '') + '>';
    } else {
      inner = '<input type="' + (f.type || 'text') + '" id="' + id + '" name="' + f.name + '" value="' +
        this.esc(val == null ? '' : val) + '"' + (f.min != null ? ' min="' + f.min + '"' : '') + '>';
    }
    return '<div class="field" data-field="' + f.name + '">' +
      '<label for="' + id + '">' + this.esc(f.label) + (f.required ? ' <span class="req">*</span>' : '') + '</label>' +
      inner + (f.hint ? '<p class="field-hint">' + this.esc(f.hint) + '</p>' : '') + '</div>';
  },

  /* Read + validate all fields. Marks errors inline and returns them. */
  collect(form, fields){
    const values = {}, errors = [];
    const mark = (name, msg) => {
      const wrap = form.querySelector('[data-field="' + name + '"]');
      if (!wrap) return;
      wrap.classList.add('has-error');
      const p = document.createElement('p');
      p.className = 'err-msg'; p.textContent = msg;
      wrap.appendChild(p);
    };
    for (const f of fields){
      if (f.computed) continue;
      const el = form.querySelector('[name="' + f.name + '"]');
      if (!el) continue;
      const wrap = form.querySelector('[data-field="' + f.name + '"]');
      if (wrap){ wrap.classList.remove('has-error'); const old = wrap.querySelector('.err-msg'); if (old) old.remove(); }
      let v = f.type === 'checkbox' ? el.checked : el.value.trim();
      if (f.required && (v === '' || v === false)){ errors.push(f.label + ' is required.'); mark(f.name, f.label + ' is required.'); continue; }
      if (f.type === 'email' && v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){ errors.push('Enter a valid email for ' + f.label + '.'); mark(f.name, 'Enter a valid email.'); continue; }
      if (f.type === 'number' && v !== ''){
        const n = Number(v);
        if (isNaN(n)){ errors.push(f.label + ' must be a number.'); mark(f.name, f.label + ' must be a number.'); continue; }
        if (f.min != null && n < f.min){ errors.push(f.label + ' must be at least ' + f.min + '.'); mark(f.name, f.label + ' must be at least ' + f.min + '.'); continue; }
        v = n;
      }
      values[f.name] = v;
    }
    return { values: values, errors: errors };
  }
};

window.UI = UI;