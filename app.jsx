// Mount everything + Tweaks
const { useEffect: useEffectApp } = React;

function App() {
  const [tweaks, setTweak] = useTweaks(window.TWEAK_DEFAULTS);

  // Apply palette tweaks live — todas variaciones sobre el azul/rojo institucional
  useEffectApp(() => {
    const root = document.documentElement;
    if (tweaks.palette === 'institucional') {
      // Default: azul + rojo institucionales (web oficial)
      root.style.setProperty('--puey-navy', '#012561');
      root.style.setProperty('--puey-navy-deep', '#012561');
      root.style.setProperty('--puey-red', '#ce2026');
      root.style.setProperty('--puey-red-deep', '#ce2026');
    } else if (tweaks.palette === 'navy-fuerte') {
      root.style.setProperty('--puey-navy', '#00163f');
      root.style.setProperty('--puey-navy-deep', '#00163f');
      root.style.setProperty('--puey-red', '#ce2026');
      root.style.setProperty('--puey-red-deep', '#ce2026');
    } else if (tweaks.palette === 'rojo-fuerte') {
      root.style.setProperty('--puey-navy', '#012561');
      root.style.setProperty('--puey-navy-deep', '#012561');
      root.style.setProperty('--puey-red', '#e1252b');
      root.style.setProperty('--puey-red-deep', '#e1252b');
    }
  }, [tweaks.palette]);

  return (
    <>
      <TweaksPanel title="Tweaks">
        <TweakSection label="Hero · Copy">
          <TweakText label="Titular" value={tweaks.heroHeadline} onChange={v => setTweak('heroHeadline', v)} />
          <TweakText label="Acento" value={tweaks.heroAccent} onChange={v => setTweak('heroAccent', v)} />
          <TweakText label="Subtítulo" value={tweaks.heroSub} onChange={v => setTweak('heroSub', v)} />
          <TweakText label="CTA principal" value={tweaks.ctaPrimary} onChange={v => setTweak('ctaPrimary', v)} />
        </TweakSection>

        <TweakSection label="Paleta institucional">
          <TweakRadio
            label="Variación"
            value={tweaks.palette}
            options={[
              { value: 'institucional', label: 'Default' },
              { value: 'navy-fuerte', label: 'Navy +' },
              { value: 'rojo-fuerte', label: 'Rojo +' },
            ]}
            onChange={v => setTweak('palette', v)}
          />
        </TweakSection>

        <TweakSection label="Manager">
          <TweakText label="Nombre / rol" value={tweaks.managerName} onChange={v => setTweak('managerName', v)} />
          <TweakText label="WhatsApp (sin +)" value={tweaks.managerWhatsapp} onChange={v => setTweak('managerWhatsapp', v)} />
        </TweakSection>
      </TweaksPanel>

      <ApplyHeroTweaks tweaks={tweaks} />
    </>
  );
}

function ApplyHeroTweaks({ tweaks }) {
  useEffectApp(() => {
    const h1 = document.querySelector('.hero h1');
    if (h1) {
      const headline = tweaks.heroHeadline || '';
      const accent = tweaks.heroAccent || '';
      const parts = headline.split(accent);
      if (accent && headline.includes(accent)) {
        h1.innerHTML = `${parts[0]}<span class="accent">${accent}</span>${parts[1] || ''}.<br/>Vas a hacer amigos<br/>para toda la vida.`;
      } else {
        h1.innerHTML = `${headline}.<br/>Vas a hacer amigos<br/>para toda la vida.`;
      }
    }
    const sub = document.querySelector('.hero-sub');
    if (sub) sub.textContent = tweaks.heroSub;
    const cta = document.querySelector('.hero-actions .btn-primary');
    if (cta) cta.innerHTML = `${tweaks.ctaPrimary} →`;
  }, [tweaks]);
  return null;
}

function FormHost() {
  const [tweaks] = useTweaks(window.TWEAK_DEFAULTS);
  return <PueyForm tweaks={tweaks} />;
}

ReactDOM.createRoot(document.getElementById('form-root')).render(<FormHost />);
ReactDOM.createRoot(document.getElementById('faq-root')).render(<PueyFAQ />);
ReactDOM.createRoot(document.getElementById('location-root')).render(<PueyLocation />);

const tweaksHost = document.createElement('div');
document.body.appendChild(tweaksHost);
ReactDOM.createRoot(tweaksHost).render(<App />);
