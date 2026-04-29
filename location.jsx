// Location / map section
const locStyles = {
  wrap: { maxWidth: 1240, margin: '0 auto' },
  grid: { marginTop: 48, display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 40, alignItems: 'stretch' },
  mapBox: { background: '#fff', border: '1px solid var(--puey-line)', minHeight: 440, position: 'relative', overflow: 'hidden' },
  mapInner: { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12, color: 'var(--puey-muted)' },
  info: { background: 'var(--puey-navy)', color: '#fff', padding: 40, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderRadius: 2 },
  infoBlock: { paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.12)', marginTop: 20 },
  infoLabel: { fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#fff', marginBottom: 8, fontWeight: 600, opacity: 0.7 },
  infoVal: { fontSize: 17, fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '0.02em' },
};

function Location() {
  return (
    <div style={locStyles.wrap}>
      <span className="eyebrow">Cómo llegar</span>
      <h2 className="section-title">Estamos en <span className="accent">Benavídez</span>,<br/>zona norte.</h2>
      <p className="section-lead">Av. Agustín M. García 9500, esquina Ruta Provincial 27. Estacionamiento dentro del club. Diez minutos de Nordelta, quince de Pacheco.</p>

      <div style={locStyles.grid} className="loc-grid">
        <div style={locStyles.mapBox}>
          {/* Map placeholder — stylized */}
          <svg viewBox="0 0 600 440" style={{ width: '100%', height: '100%', display: 'block' }} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="600" height="440" fill="#e9ecf2"/>
            {/* grid */}
            <g stroke="rgba(14,14,14,0.06)" strokeWidth="1">
              {Array.from({length: 15}).map((_,i) => <line key={'v'+i} x1={i*40} y1="0" x2={i*40} y2="440" />)}
              {Array.from({length: 12}).map((_,i) => <line key={'h'+i} x1="0" y1={i*40} x2="600" y2={i*40} />)}
            </g>
            {/* river */}
            <path d="M 0 80 Q 150 60 300 100 T 600 90" stroke="#c2d3e8" strokeWidth="32" fill="none" opacity="0.8"/>
            <text x="40" y="76" fontSize="10" fill="#5d6478" fontFamily="Open Sans, sans-serif" letterSpacing="2">RÍO LUJÁN</text>
            {/* roads */}
            <line x1="0" y1="220" x2="600" y2="220" stroke="#012561" strokeWidth="4" opacity="0.85"/>
            <text x="20" y="214" fontSize="10" fill="#012561" fontFamily="Open Sans, sans-serif" letterSpacing="2" fontWeight="700">RUTA 27</text>
            <line x1="320" y1="0" x2="320" y2="440" stroke="#012561" strokeWidth="3" opacity="0.7"/>
            <text x="328" y="20" fontSize="10" fill="#012561" fontFamily="Open Sans, sans-serif" letterSpacing="2" fontWeight="700">AV. AGUSTÍN M. GARCÍA</text>
            <line x1="0" y1="340" x2="600" y2="340" stroke="#012561" strokeWidth="1.5" opacity="0.4"/>
            <line x1="180" y1="0" x2="180" y2="440" stroke="#012561" strokeWidth="1.5" opacity="0.4"/>
            <line x1="460" y1="0" x2="460" y2="440" stroke="#012561" strokeWidth="1.5" opacity="0.4"/>
            {/* club outline */}
            <g transform="translate(280, 235)">
              <rect x="-50" y="-30" width="120" height="80" fill="#ce2026" opacity="0.18" stroke="#ce2026" strokeWidth="2"/>
              <rect x="-46" y="-26" width="50" height="34" fill="none" stroke="#ce2026" strokeWidth="1" strokeDasharray="3 2"/>
              <rect x="8" y="-26" width="58" height="34" fill="none" stroke="#ce2026" strokeWidth="1" strokeDasharray="3 2"/>
              <rect x="-46" y="12" width="112" height="34" fill="none" stroke="#ce2026" strokeWidth="1" strokeDasharray="3 2"/>
            </g>
            {/* pin */}
            <g transform="translate(320, 220)">
              <circle r="44" fill="#ce2026" opacity="0.15"/>
              <circle r="22" fill="#ce2026" opacity="0.3"/>
              <circle r="10" fill="#ce2026" stroke="#012561" strokeWidth="2"/>
            </g>
            <g transform="translate(335, 200)">
              <rect x="0" y="0" width="180" height="44" fill="#012561"/>
              <text x="12" y="18" fontSize="11" fill="#fff" fontFamily="Roboto Condensed, sans-serif" letterSpacing="2" fontWeight="700">CLUB PUEYRREDÓN</text>
              <text x="12" y="34" fontSize="9" fill="rgba(255,255,255,0.75)" fontFamily="Open Sans, sans-serif">Av. A. M. García 9500</text>
            </g>
          </svg>
          <div style={{ position: 'absolute', bottom: 12, left: 12, fontFamily: 'ui-monospace, monospace', fontSize: 10, letterSpacing: '0.1em', color: 'rgba(1,37,97,0.45)', textTransform: 'uppercase' }}>
            [ MAPA ESTILIZADO · INSERTAR EMBED DE GOOGLE MAPS ]
          </div>
        </div>

        <div style={locStyles.info}>
          <div>
            <div style={locStyles.infoLabel}>Dirección</div>
            <div style={locStyles.infoVal}>Av. Agustín M. García 9500</div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, marginTop: 4 }}>esquina Ruta Provincial 27<br/>Benavídez · Buenos Aires</div>

            <div style={locStyles.infoBlock}>
              <div style={locStyles.infoLabel}>Días de actividad</div>
              <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 15, lineHeight: 1.8 }}>
                Lunes · 18:30hs (M10 a M13)<br/>
                Miércoles · 18:30hs (todas)<br/>
                Sábados · 10:00hs (partidos)
              </div>
            </div>

            <div style={locStyles.infoBlock}>
              <div style={locStyles.infoLabel}>Contacto directo</div>
              <a href="https://wa.me/5491137321346" style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '0.04em', fontWeight: 600 }}>+54 9 11 3732 1346</a>
            </div>
          </div>

          <div style={{ marginTop: 28, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Club+Pueyrredon+Benavidez"
              target="_blank" rel="noopener"
              className="btn btn-primary"
            >Abrir en Google Maps →</a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .loc-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

window.PueyLocation = Location;
