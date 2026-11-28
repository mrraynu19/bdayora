(() => {
  'use strict';

  // Site-owner switches: change only these values to enable or disable a format.
  // Social Bar and Popunder remain off by default because they are intrusive formats.
  const CONFIG = Object.freeze({
    nativeBannerEnabled: true,
    socialBarEnabled: false,
    smartlinkEnabled: true,
    popunderEnabled: false,
    nativeBannerScriptUrl: 'https://bicea.org/21/ea2bd906f0da842ca4051e927a7df025',
    nativeBannerContainerId: 'container-ea2bd906f0da842ca4051e927a7df025',
    socialBarScriptUrl: 'https://bicea.org/14/bd0945746a2dc8bb09e6fa41052b622f',
    smartlinkDestination: 'https://arwf.org/4/392d6e7417fafb405c335a0997e16d2b',
    popunderScriptUrl: 'https://afders.org/1/5a11095fbf2086a461b3a3a33b30121d'
  });

  const greetingKeys = ['name', 'theme', 'msg', 'lang', 'v'];
  const injected = new Set();

  function hasGreetingParameters() {
    try {
      const params = new URLSearchParams(window.location.search);
      return greetingKeys.some(key => params.has(key));
    } catch (_) {
      return true;
    }
  }

  function isGeneratorMode() {
    const shell = document.getElementById('app-shell');
    const celebration = document.getElementById('celebration-mode');
    return !hasGreetingParameters() && Boolean(shell && !shell.hidden && celebration && celebration.hidden);
  }

  function injectScript(name, source, options = {}) {
    const id = `bdayora-ad-${name}`;
    const existing = document.getElementById(id);
    if (!isGeneratorMode() || injected.has(name) || existing) return existing || null;

    const script = document.createElement('script');
    script.id = id;
    script.src = source;
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    if (options.fetchPriority) script.setAttribute('fetchpriority', options.fetchPriority);
    injected.add(name);
    document.head.append(script);
    return script;
  }

  function createNativeBannerSlot() {
    const existing = document.getElementById('native-ad-slot');
    if (existing) return existing;
    const builder = document.querySelector('#generator .builder-grid');
    if (!builder) return null;

    const slot = document.createElement('aside');
    slot.id = 'native-ad-slot';
    slot.className = 'native-ad-slot';
    slot.setAttribute('aria-label', 'Advertisement');

    const label = document.createElement('p');
    label.className = 'native-ad-label';
    label.textContent = 'Advertisement';

    const container = document.createElement('div');
    container.id = CONFIG.nativeBannerContainerId;
    container.className = 'native-ad-container';
    slot.append(label, container);
    builder.insertAdjacentElement('afterend', slot);
    return slot;
  }

  function loadNativeBanner() {
    if (!CONFIG.nativeBannerEnabled) return;
    const slot = createNativeBannerSlot();
    if (!slot) return;

    const load = () => {
      if (!isGeneratorMode() || !slot.isConnected) {
        slot.remove();
        return;
      }
      const script = injectScript('native-banner', CONFIG.nativeBannerScriptUrl, { fetchPriority: 'high' });
      if (!script) {
        slot.remove();
        return;
      }
      script.addEventListener('error', () => slot.remove(), { once: true });
      window.setTimeout(() => {
        const container = document.getElementById(CONFIG.nativeBannerContainerId);
        if (container && container.childElementCount === 0) slot.remove();
      }, 12000);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      }, { rootMargin: '240px 0px' });
      observer.observe(slot);
    } else if ('requestIdleCallback' in window) {
      window.requestIdleCallback(load, { timeout: 3000 });
    } else {
      window.setTimeout(load, 1500);
    }
  }

  function createSponsoredCard() {
    if (!CONFIG.smartlinkEnabled || !isGeneratorMode() || document.getElementById('bdayora-sponsored-section')) return;
    const themes = document.getElementById('themes');
    if (!themes) return;

    const section = document.createElement('section');
    section.id = 'bdayora-sponsored-section';
    section.className = 'sponsored-section section-pad';
    section.setAttribute('aria-label', 'Sponsored content');

    const width = document.createElement('div');
    width.className = 'page-width';
    const link = document.createElement('a');
    link.className = 'sponsored-card';
    link.href = CONFIG.smartlinkDestination;
    link.target = '_blank';
    link.rel = 'sponsored noopener noreferrer';
    link.setAttribute('aria-label', 'Sponsored: Discover Something Interesting. Explore Now. Opens in a new tab.');

    const copy = document.createElement('span');
    copy.className = 'sponsored-copy';
    const label = document.createElement('span');
    label.className = 'sponsored-label';
    label.textContent = 'SPONSORED';
    const headline = document.createElement('span');
    headline.className = 'sponsored-headline';
    headline.textContent = 'Discover Something Interesting';
    const description = document.createElement('span');
    description.className = 'sponsored-description';
    description.textContent = 'Explore something new through this featured link.';
    copy.append(label, headline, description);

    const cta = document.createElement('span');
    cta.className = 'sponsored-cta';
    cta.append(document.createTextNode('Explore Now'));
    const icon = document.createElement('span');
    icon.className = 'sponsored-external-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '↗';
    cta.append(icon);

    link.append(copy, cta);
    width.append(link);
    section.append(width);
    themes.insertAdjacentElement('afterend', section);
  }

  function initialize() {
    if (!isGeneratorMode()) return;
    createSponsoredCard();
    loadNativeBanner();
    if (CONFIG.socialBarEnabled) injectScript('social-bar', CONFIG.socialBarScriptUrl);
    if (CONFIG.popunderEnabled) injectScript('popunder', CONFIG.popunderScriptUrl);
  }

  window.BDAYORA_ADS_CONFIG = CONFIG;
  window.BDAYORA_ADS = Object.freeze({ initialize });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
