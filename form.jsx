// Form de inscripción rápida
const { useState, useMemo } = React;

const CATEGORIES = [
{ code: 'M6', yearFrom: 2020, label: '2020 o posterior', schedule: { days: 'Miércoles', time: '18:30hs', detail: 'Una vez por semana · Miércoles 18:30hs' }, manager: { name: 'Manager M6', whatsapp: '5491137321346' } },
{ code: 'M7', yearFrom: 2019, yearTo: 2019, label: '2019', schedule: { days: 'Miércoles', time: '18:30hs', detail: 'Una vez por semana · Miércoles 18:30hs' }, manager: { name: 'Manager M7', whatsapp: '5491137321346' } },
{ code: 'M8', yearFrom: 2018, yearTo: 2018, label: '2018', schedule: { days: 'Miércoles', time: '18:30hs', detail: 'Una vez por semana · Miércoles 18:30hs' }, manager: { name: 'Manager M8', whatsapp: '5491137321346' } },
{ code: 'M9', yearFrom: 2017, yearTo: 2017, label: '2017', schedule: { days: 'Miércoles', time: '18:30hs', detail: 'Una vez por semana · Miércoles 18:30hs' }, manager: { name: 'Manager M9', whatsapp: '5491137321346' } },
{ code: 'M10', yearFrom: 2016, yearTo: 2016, label: '2016', schedule: { days: 'Lunes y Miércoles', time: '18:30hs', detail: 'Dos entrenamientos · Lunes y Miércoles 18:30hs' }, manager: { name: 'Manager M10', whatsapp: '5491137321346' } },
{ code: 'M11', yearFrom: 2015, yearTo: 2015, label: '2015', schedule: { days: 'Lunes y Miércoles', time: '18:30hs', detail: 'Dos entrenamientos · Lunes y Miércoles 18:30hs' }, manager: { name: 'Manager M11', whatsapp: '5491137321346' } },
{ code: 'M12', yearFrom: 2014, yearTo: 2014, label: '2014', schedule: { days: 'Lunes y Miércoles', time: '18:30hs', detail: 'Dos entrenamientos · Lunes y Miércoles 18:30hs' }, manager: { name: 'Manager M12', whatsapp: '5491137321346' } },
{ code: 'M13', yearFrom: 2013, yearTo: 2013, label: '2013', schedule: { days: 'Lunes y Miércoles', time: '18:30hs', detail: 'Dos entrenamientos · Lunes y Miércoles 18:30hs' }, manager: { name: 'Manager M13', whatsapp: '5491137321346' } }];


function categoryForYear(year) {
  const y = parseInt(year, 10);
  if (!y) return null;
  if (y >= 2020) return CATEGORIES[0];
  return CATEGORIES.find((c) => c.yearTo === y) || null;
}

function nextTrainingDate(category) {
  if (!category) return null;
  const now = new Date();
  const days = category.schedule.days.toLowerCase();
  const targets = [];
  if (days.includes('lunes')) targets.push(1);
  if (days.includes('miércoles')) targets.push(3);
  // pick nearest upcoming
  let best = null;
  for (let i = 0; i < 14; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    if (targets.includes(d.getDay())) {
      // skip today if past 18:30
      if (i === 0 && (now.getHours() > 18 || now.getHours() === 18 && now.getMinutes() >= 30)) continue;
      best = d;break;
    }
  }
  return best;
}

function formatDate(d) {
  if (!d) return '';
  const dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return `${dias[d.getDay()]} ${d.getDate()} de ${meses[d.getMonth()]}`;
}

const formStyles = {
  wrap: { maxWidth: 1100, margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginTop: 48, alignItems: 'start' },
  formCard: { background: '#fff', border: '1px solid var(--puey-line)', padding: 40 },
  fieldset: { border: 0, padding: 0, margin: 0, marginBottom: 28 },
  legend: { fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: 13, color: 'var(--puey-red)', marginBottom: 16, padding: 0, fontWeight: 600 },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 12 },
  label: { display: 'block', fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--puey-muted)', marginBottom: 6 },
  input: { width: '100%', padding: '12px 14px', border: '1px solid var(--puey-line)', background: 'var(--puey-paper)', fontFamily: 'inherit', fontSize: 15, borderRadius: 2, outline: 'none', transition: 'border-color .15s' },
  childRow: { background: 'var(--puey-paper)', padding: 16, marginBottom: 10, position: 'relative', borderLeft: '3px solid var(--puey-red)' },
  addBtn: { background: 'transparent', border: '1px dashed var(--puey-line)', padding: '12px 16px', width: '100%', fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: 13, color: 'var(--puey-muted)', borderRadius: 2 },
  removeBtn: { position: 'absolute', top: 8, right: 8, background: 'transparent', border: 0, color: 'var(--puey-muted)', fontSize: 18, lineHeight: 1, padding: 4 },
  helper: { fontSize: 12, color: 'var(--puey-muted)', marginTop: 6 },
  resultCard: { background: 'var(--puey-navy)', color: '#fff', padding: 40, position: 'sticky', top: 88, borderRadius: 2 },
  resultEyebrow: { fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '0.16em', fontSize: 12, color: '#fff', fontWeight: 600 },
  resultBig: { fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 1, marginTop: 8, marginBottom: 4, fontWeight: 600 },
  resultSub: { color: 'rgba(255,255,255,0.7)', fontSize: 15 },
  childTag: { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(206,32,38,0.18)', border: '1px solid rgba(206,32,38,0.5)', color: '#fff', padding: '6px 12px', fontSize: 13, fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase', marginRight: 8, marginBottom: 8, fontWeight: 600 }
};

function Form({ tweaks }) {
  const [parent, setParent] = useState({ name: '', whatsapp: '' });
  const [children, setChildren] = useState([{ id: 1, name: '', year: '' }]);
  const [submitted, setSubmitted] = useState(false);

  const validChildren = useMemo(() =>
  children.filter((c) => c.name.trim() && c.year && categoryForYear(c.year)),
  [children]);

  const summary = useMemo(() => {
    if (!validChildren.length) return null;
    return validChildren.map((c) => {
      const cat = categoryForYear(c.year);
      const next = nextTrainingDate(cat);
      return { ...c, category: cat, nextDate: next };
    });
  }, [validChildren]);

  const canSubmit = parent.name.trim() && parent.whatsapp.trim() && validChildren.length > 0;

  function updateChild(id, key, val) {
    setChildren((cs) => cs.map((c) => c.id === id ? { ...c, [key]: val } : c));
  }
  function addChild() {
    setChildren((cs) => [...cs, { id: Date.now(), name: '', year: '' }]);
  }
  function removeChild(id) {
    setChildren((cs) => cs.length > 1 ? cs.filter((c) => c.id !== id) : cs);
  }

  function buildChildMessage(c) {
    const msg = `Hola! Soy ${parent.name} (${parent.whatsapp}).\n\nQuiero anotar a ${c.name}, nació en ${c.year}, le toca categoría ${c.category.code}.\n\n¿Qué día y horario me confirman para el próximo entrenamiento? ¡Gracias!`;
    return encodeURIComponent(msg);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
    setTimeout(() => {
      const el = document.querySelector('#anotarme .result-card');
      if (el) el.scrollIntoView ? null : null; // avoid scrollIntoView
    }, 50);
  }

  return (
    <div className="container" style={formStyles.wrap}>
      <span className="eyebrow">Anotate al próximo entrenamiento</span>
      <h2 className="section-title">Dejanos tus datos<br />y te <span className="accent">esperamos</span>.</h2>
      <p className="section-lead">Completá los datos del papá o mamá y los chicos que querés anotar. Te decimos qué día y hora es el próximo entrenamiento, y te ponemos en contacto con el Manager de la división.</p>

      <div style={formStyles.grid} className="form-grid">
        <form style={formStyles.formCard} onSubmit={handleSubmit}>
          <fieldset style={formStyles.fieldset}>
            <legend style={formStyles.legend}>01 · Datos del papá / mamá</legend>
            <div style={{ marginBottom: 12 }}>
              <label style={formStyles.label}>Nombre completo</label>
              <input
                style={formStyles.input}
                type="text"
                placeholder="Ej: María Pérez"
                value={parent.name}
                onChange={(e) => setParent({ ...parent, name: e.target.value })}
                required />
              
            </div>
            <div>
              <label style={formStyles.label}>WhatsApp</label>
              <input
                style={formStyles.input}
                type="tel"
                placeholder="Ej: +54 9 11 1234 5678"
                value={parent.whatsapp}
                onChange={(e) => setParent({ ...parent, whatsapp: e.target.value })}
                required />
              
              <p style={formStyles.helper}>Lo usamos solo para contactarte. No se comparte con nadie más.</p>
            </div>
          </fieldset>

          <fieldset style={formStyles.fieldset}>
            <legend style={formStyles.legend}>02 · Chicos a anotar</legend>
            {children.map((c, i) =>
            <div key={c.id} style={formStyles.childRow}>
                {children.length > 1 &&
              <button type="button" style={formStyles.removeBtn} onClick={() => removeChild(c.id)} aria-label="Quitar">×</button>
              }
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--puey-muted)', marginBottom: 8 }}>
                  Chico #{i + 1}
                </div>
                <div style={formStyles.row} className="child-row-grid">
                  <div>
                    <label style={formStyles.label}>Nombre</label>
                    <input
                    style={formStyles.input}
                    type="text"
                    placeholder="Nombre del chico"
                    value={c.name}
                    onChange={(e) => updateChild(c.id, 'name', e.target.value)} />
                  
                  </div>
                  <div>
                    <label style={formStyles.label}>Año de nacimiento</label>
                    <select
                    style={formStyles.input}
                    value={c.year}
                    onChange={(e) => updateChild(c.id, 'year', e.target.value)}>
                    
                      <option value="">Elegir año…</option>
                      <option value="2020">2020 o posterior · M6</option>
                      <option value="2019">2019 · M7</option>
                      <option value="2018">2018 · M8</option>
                      <option value="2017">2017 · M9</option>
                      <option value="2016">2016 · M10</option>
                      <option value="2015">2015 · M11</option>
                      <option value="2014">2014 · M12</option>
                      <option value="2013">2013 · M13</option>
                    </select>
                  </div>
                </div>
                {c.year && categoryForYear(c.year) &&
              <p style={{ ...formStyles.helper, color: 'var(--puey-red)', fontWeight: 600 }}>
                    → Categoría {categoryForYear(c.year).code} · {categoryForYear(c.year).schedule.detail}
                  </p>
              }
              </div>
            )}
            <button type="button" style={formStyles.addBtn} onClick={addChild}>+ Sumar otro hijo</button>
          </fieldset>

          <button type="submit" className="btn btn-primary" disabled={!canSubmit} style={{ width: '100%', justifyContent: 'center', opacity: canSubmit ? 1 : 0.4 }}>
            Ver próximo entrenamiento →
          </button>
        </form>

        <div style={formStyles.resultCard} className="result-card">
          {!submitted || !summary ?
          <div>
              <div style={formStyles.resultEyebrow}>Tu próximo entrenamiento</div>
              <div style={formStyles.resultBig}>Falta poco.</div>
              <p style={formStyles.resultSub}>Completá el formulario y te decimos exactamente qué día y a qué hora viene tu hijo a entrenar — más el contacto directo del Manager o el Head Coach de su división.</p>
              <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ ...formStyles.resultEyebrow, marginBottom: 12 }}>Lo que pasa después</div>
                <ol style={{ paddingLeft: 18, color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 1.8, margin: 0 }}>
                  <li>Te confirmamos día y hora del próximo entrenamiento</li>
                  <li>Te ponemos en contacto directo con el Manager</li>
                  <li>Vienen al club, los recibimos y arrancan a entrenar</li>
                </ol>
              </div>
            </div> :

          <div>
              <div style={formStyles.resultEyebrow}>{summary.length === 1 ? 'Próximo entrenamiento' : `${summary.length} chicos anotados`}</div>
              <div style={{ ...formStyles.resultBig, fontSize: 32, marginBottom: 4 }}>{summary.length === 1 ? '¡Listo!' : 'Una inscripción por chico'}</div>
              <p style={{ ...formStyles.resultSub, marginBottom: 24 }}>
                {summary.length === 1
                  ? 'Confirmá con el Manager y te esperamos en la cancha.'
                  : 'Cada chico tiene su Manager y su horario. Avisale a cada uno por WhatsApp y los esperamos.'}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {summary.map((c, idx) =>
                  <div key={c.id} style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderLeft: '3px solid var(--puey-red)',
                    padding: 18,
                    borderRadius: 2
                  }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 6 }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em' }}>
                        {c.name}
                      </div>
                      <div style={{ ...formStyles.childTag, marginRight: 0, marginBottom: 0, fontSize: 12 }}>
                        {c.category.code}
                      </div>
                    </div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', marginBottom: 4 }}>
                      <strong style={{ color: '#fff', fontWeight: 600 }}>{formatDate(c.nextDate)}</strong> · 18:30hs
                    </div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginBottom: 14 }}>
                      {c.category.schedule.detail}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <a
                        href={`https://wa.me/${c.category.manager.whatsapp}?text=${buildChildMessage(c)}`}
                        target="_blank"
                        rel="noopener"
                        className="btn btn-whatsapp"
                        style={{ justifyContent: 'center', padding: '12px 18px', fontSize: 13 }}>
                        ✓ Avisar al Manager de {c.category.code}
                      </a>
                    </div>
                    <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 10, marginBottom: 0, letterSpacing: '0.04em' }}>
                      Manager: <strong style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>{c.category.manager.name}</strong>
                    </p>
                  </div>
                )}
              </div>

              <a
                href={`https://wa.me/${tweaks.managerWhatsapp}`}
                target="_blank"
                rel="noopener"
                className="btn btn-ghost"
                style={{ justifyContent: 'center', marginTop: 18, width: '100%' }}>
                Hablar con la Coordinación general
              </a>
            </div>
          }
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .child-row-grid { grid-template-columns: 1fr !important; }
        }
        input:focus, select:focus { border-color: var(--puey-navy) !important; }
      `}</style>
    </div>);

}

window.PueyForm = Form;