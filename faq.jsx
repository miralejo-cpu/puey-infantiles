// FAQ accordion
const { useState: useStateFaq } = React;

const FAQ_ITEMS = [
  {
    q: '¿Necesita experiencia previa para empezar?',
    a: 'No. La mayoría de los chicos arrancan sin haber tocado nunca una pelota de rugby. Los entrenadores trabajan por categoría y se adaptan al nivel de cada uno. Lo único que hace falta son ganas de jugar.'
  },
  {
    q: '¿Qué tiene que llevar el primer día?',
    a: 'Ropa cómoda para hacer deporte, botines (o zapatillas si todavía no tiene), agua y muchas ganas. Nosotros te recibimos en la entrada y te llevamos hasta el grupo de su categoría.'
  },
  {
    q: '¿El rugby infantil es peligroso?',
    a: 'En las categorías más chicas (M6 a M9) se juega sin tackle real. La progresión hacia el contacto es gradual, supervisada por entrenadores formados. La URBA tiene protocolos estrictos para infantiles.'
  },
  {
    q: '¿Pueden venir mis dos hijos aunque tengan distinta edad?',
    a: 'Sí, cada uno entrena con su categoría. Si entran en la misma franja (M6-M9 o M10-M13), comparten día y horario. Si están en franjas distintas, los miércoles coincide para todos a las 18:30hs.'
  },
  {
    q: '¿Qué pasa si llueve?',
    a: 'Si la lluvia es fuerte se suspende. Avisamos por el grupo de WhatsApp de la categoría — por eso te pedimos el contacto en el formulario.'
  },
  {
    q: '¿Cómo es un sábado de partido?',
    a: 'Los partidos son a las 10hs, alternando local y visitante. Cuando es de local, vienen al club temprano, juegan, y después se quedan a comer con la categoría. Es el momento más lindo de la semana.'
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Te lo cuenta el Manager con todos los detalles cuando vengan al primer entrenamiento.  Hay cuota social del club y descuentos por hermanos. La idea es que vengan al club, conozcan el deporte, sus nuevos amigos y después puedas asociarte.'
  },
  {
    q: '¿Necesita apto médico?',
    a: 'Sí, es requisito de la URBA para todos los chicos. Para el primer entrenamiento de prueba no hace falta — se pide después, cuando ya decidieron sumarse. En la web del club hay info detallada.'
  },
];

const faqStyles = {
  wrap: { maxWidth: 980, margin: '0 auto' },
  list: { marginTop: 48, borderTop: '1px solid var(--puey-line)' },
  item: { borderBottom: '1px solid var(--puey-line)' },
  trigger: { width: '100%', background: 'transparent', border: 0, padding: '24px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, textAlign: 'left', cursor: 'pointer' },
  q: { fontFamily: 'var(--font-display)', fontSize: 22, textTransform: 'none', fontWeight: 500, letterSpacing: 0, lineHeight: 1.3, color: 'var(--puey-ink)' },
  plus: { flex: '0 0 auto', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', border: '1px solid var(--puey-line)', fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--puey-red)', transition: 'transform .2s, background .2s, color .2s', fontWeight: 600 },
  body: { padding: '0 48px 24px 8px', color: 'var(--puey-muted)', fontSize: 16, lineHeight: 1.65, maxWidth: 720 },
};

function FAQ() {
  const [open, setOpen] = useStateFaq(0);
  return (
    <div className="container" style={faqStyles.wrap}>
      <span className="eyebrow">Preguntas frecuentes</span>
      <h2 className="section-title">Lo que <span className="accent">siempre</span><br/>nos preguntan.</h2>
      <p className="section-lead">Si no encontrás tu respuesta, escribinos por WhatsApp. Te respondemos enseguida.</p>

      <div style={faqStyles.list}>
        {FAQ_ITEMS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i} style={faqStyles.item}>
              <button style={faqStyles.trigger} onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                <span style={faqStyles.q}>{item.q}</span>
                <span style={{ ...faqStyles.plus, transform: isOpen ? 'rotate(45deg)' : 'rotate(0)', background: isOpen ? 'var(--puey-red)' : '#fff', color: isOpen ? '#fff' : 'var(--puey-red)', borderColor: isOpen ? 'var(--puey-red)' : 'var(--puey-line)' }}>+</span>
              </button>
              {isOpen && <div style={faqStyles.body}>{item.a}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

window.PueyFAQ = FAQ;
