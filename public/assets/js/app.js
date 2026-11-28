(() => {
  'use strict';
  const templates = window.BDAYORA_TEMPLATES || [];
  const locales = window.BDAYORA_LOCALES || {};
  const supported = Object.keys(locales);
  const byId = id => document.getElementById(id);
  const q = selector => document.querySelector(selector);
  const maxName = 50;
  const maxMessage = 240;
  let currentLocale = 'en';
  let strings = locales.en || {};
  let selectedTheme = 'pink-hearts';
  let activeCategory = 'all';
  let messageTouched = false;
  let generated = null;
  let toastTimer = 0;
  let activeConfetti = false;

  const categoryKeys = { all: 'categoryAll', romantic: 'catRomantic', cute: 'catCute', luxury: 'catLuxury', fun: 'catFun', minimal: 'catMinimal', special: 'catSpecial' };
  const themeIndex = Object.fromEntries(templates.map((item, index) => [item.id, index]));
  const getTemplate = id => templates.find(item => item.id === id) || templates[0];
  const text = (key, fallback = '') => strings[key] || fallback || key;
  const graphemes = value => {
    if (window.Intl && Intl.Segmenter) return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value), part => part.segment);
    return Array.from(value);
  };
  const countGraphemes = value => graphemes(value).length;
  const safeStorage = {
    get(key) { try { return window.localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch (_) {} }
  };
  function preferredLanguage() {
    const saved = safeStorage.get('bdayora.lang');
    if (saved && supported.includes(saved)) return saved;
    const browser = (navigator.languages && navigator.languages[0] || navigator.language || 'en').toLowerCase();
    const exact = browser.split('-')[0];
    return supported.includes(exact) ? exact : 'en';
  }
  function setLocalizedNode(node, value) {
    const arrow = node.querySelector(':scope > [aria-hidden="true"]');
    if (arrow) {
      Array.from(node.childNodes).filter(child => child.nodeType === Node.TEXT_NODE).forEach(child => child.remove());
      node.insertBefore(document.createTextNode(`${value} `), arrow);
    } else node.textContent = value;
  }
  function applyLocale(code, options = {}) {
    currentLocale = supported.includes(code) ? code : 'en';
    strings = locales[currentLocale] || locales.en;
    document.documentElement.lang = currentLocale;
    document.documentElement.dir = currentLocale === 'ar' ? 'rtl' : 'ltr';
    const select = byId('language-select');
    if (select) select.value = currentLocale;
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.dataset.i18n;
      if (strings[key]) setLocalizedNode(node, strings[key]);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(node => {
      const value = text(node.dataset.i18nPlaceholder);
      if (value) node.setAttribute('placeholder', value);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(node => {
      const value = text(node.dataset.i18nAria);
      if (value) node.setAttribute('aria-label', value);
    });
    if (!messageTouched && byId('birthday-message')) byId('birthday-message').value = text('celebrationDefault');
    updateCounts();
    renderFilters();
    renderThemes();
    renderFaq();
    updatePreview();
    if (options.persist) safeStorage.set('bdayora.lang', currentLocale);
  }
  function updateCounts() {
    const name = byId('recipient-name');
    const message = byId('birthday-message');
    if (name) byId('name-count').textContent = `${countGraphemes(name.value)} / ${maxName}`;
    if (message) byId('message-count').textContent = `${countGraphemes(message.value)} / ${maxMessage}`;
  }
  function categoryName(category) {
    const key = categoryKeys[category];
    return key ? text(key) : category;
  }
  function renderFilters() {
    const host = byId('category-filters');
    if (!host) return;
    host.replaceChildren();
    ['all', 'romantic', 'cute', 'luxury', 'fun', 'minimal', 'special'].forEach(category => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-chip';
      button.textContent = text(categoryKeys[category]);
      button.setAttribute('aria-pressed', String(activeCategory === category));
      button.addEventListener('click', () => { activeCategory = category; renderFilters(); renderThemes(); });
      host.append(button);
    });
  }
  function renderThemes() {
    const host = byId('theme-grid');
    if (!host) return;
    host.replaceChildren();
    const visible = templates.filter(template => activeCategory === 'all' || template.category === activeCategory);
    const tabStopId = visible.some(template => template.id === selectedTheme) ? selectedTheme : visible[0]?.id;
    visible.forEach(template => {
      const index = themeIndex[template.id];
      const label = strings.themeNames && strings.themeNames[index] || template.name;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'theme-option';
      button.setAttribute('role', 'radio');
      button.setAttribute('aria-checked', String(template.id === selectedTheme));
      button.tabIndex = template.id === tabStopId ? 0 : -1;
      button.setAttribute('aria-label', `${label} — ${categoryName(template.category)}`);
      const swatch = document.createElement('span');
      swatch.className = `theme-swatch theme-${template.id}`;
      swatch.setAttribute('aria-hidden', 'true');
      const marker = document.createElement('span');
      marker.className = 'swatch-name';
      marker.textContent = template.mark;
      swatch.append(marker);
      const title = document.createElement('span');
      title.className = 'theme-option-label';
      title.textContent = label;
      const category = document.createElement('span');
      category.className = 'theme-option-category';
      category.textContent = categoryName(template.category);
      button.append(swatch, title, category);
      if (template.id === selectedTheme) {
        const check = document.createElement('span');
        check.className = 'selected-mark';
        check.setAttribute('aria-hidden', 'true');
        check.textContent = '✓';
        button.append(check);
      }
      button.addEventListener('click', () => {
        selectedTheme = template.id;
        renderThemes();
        updatePreview();
        byId('theme-grid').querySelector('[aria-checked="true"]')?.focus();
      });
      host.append(button);
    });
  }
  function renderFaq() {
    const host = byId('faq-list');
    if (!host || !Array.isArray(strings.faqQuestions)) return;
    host.replaceChildren();
    strings.faqQuestions.forEach((question, index) => {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      const answer = document.createElement('p');
      summary.textContent = question;
      answer.textContent = strings.faqAnswers[index] || '';
      details.append(summary, answer);
      host.append(details);
    });
  }
  function currentName() { return (byId('recipient-name')?.value || '').trim().replace(/\s+/gu, ' '); }
  function currentMessage() { return (byId('birthday-message')?.value || '').trim(); }
  function headingFor(name) { return (strings.birthdayHeading || 'Happy Birthday, {name}!').replace('{name}', name); }
  function greetingMessage(custom) { return custom || text('celebrationDefault'); }
  function updatePreview() {
    const name = currentName();
    const message = currentMessage();
    const template = getTemplate(selectedTheme);
    const card = byId('preview-card');
    if (!card || !template) return;
    if (generated && (currentName() !== generated.name || message !== generated.message || selectedTheme !== generated.theme || currentLocale !== generated.lang)) {
      generated = null;
      byId('result-panel').hidden = true;
      byId('generated-link').value = '';
      setToast(text('editedAfterGenerate'));
    }
    card.className = `greeting-card theme-${template.id}`;
    byId('preview-name').textContent = name || text('previewDefaultName');
    byId('preview-greeting').textContent = (strings.birthdayShort || 'Happy Birthday');
    byId('preview-message').textContent = message || text('celebrationDefault');
    byId('preview-emoji').textContent = template.mark;
    const validName = name.length > 0 && countGraphemes(name) <= maxName;
    const validMessage = countGraphemes(message) <= maxMessage;
    byId('generate-button').disabled = !(validName && validMessage);
    byId('name-error').textContent = name && !validName ? text('nameTooLong') : '';
    if (byId('message-help')) byId('message-help').textContent = validMessage ? text('messageHelp') : text('messageTooLong');
    byId('message-help').classList.toggle('field-error', !validMessage);
    updateCounts();
  }
  function parseGreeting() {
    let params;
    try { params = new URL(window.location.href).searchParams; }
    catch (_) { return { invalid: true, reason: 'invalid' }; }
    const hasGreeting = params.has('name') || params.has('theme') || params.has('msg') || params.has('lang') || params.has('v');
    if (!hasGreeting) return null;
    if (params.has('v') && params.get('v') !== '1') return { invalid: true, reason: 'invalid' };
    const rawName = params.get('name') || '';
    const name = rawName.trim().replace(/\s+/gu, ' ');
    if (!name || rawName.length > 200 || countGraphemes(name) > maxName) return { invalid: true, reason: 'invalid' };
    const rawMessage = params.get('msg') || '';
    if (rawMessage.length > 1000 || countGraphemes(rawMessage) > maxMessage) return { invalid: true, reason: 'invalid' };
    const rawTheme = params.get('theme') || 'pink-hearts';
    const themeInvalid = !templates.some(item => item.id === rawTheme);
    const rawLang = params.get('lang') || preferredLanguage();
    const langInvalid = !supported.includes(rawLang);
    return { name, message: rawMessage, theme: themeInvalid ? 'pink-hearts' : rawTheme, lang: langInvalid ? 'en' : rawLang, themeInvalid, langInvalid };
  }
  function buildUrl(name, theme, language, message) {
    const url = new URL(window.location.href);
    url.pathname = '/';
    url.hash = '';
    url.search = '';
    url.searchParams.set('v', '1');
    url.searchParams.set('name', name);
    url.searchParams.set('theme', theme);
    url.searchParams.set('lang', language);
    if (message) url.searchParams.set('msg', message);
    return url.toString();
  }
  function setToast(message, target = 'toast') {
    const host = byId(target);
    if (!host) return;
    host.textContent = message;
    if (target === 'toast') {
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => { host.textContent = ''; }, 3600);
    }
  }
  async function copyText(value, successMessage = text('copied')) {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        copied = true;
      } else {
        const helper = document.createElement('textarea');
        helper.value = value;
        helper.setAttribute('readonly', '');
        helper.className = 'copy-helper';
        document.body.append(helper);
        helper.select();
        copied = document.execCommand('copy');
        helper.remove();
      }
    } catch (_) { copied = false; }
    if (copied) setToast(successMessage);
    else setToast(text('copyFailed'));
    return copied;
  }
  function startConfetti() {
    if (activeConfetti || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = byId('confetti-canvas');
    const ctx = canvas && canvas.getContext('2d');
    if (!ctx) return;
    activeConfetti = true;
    let raf = 0;
    let stopped = false;
    let width = 0, height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      width = window.innerWidth; height = window.innerHeight;
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const colors = ['#ec4899','#f6a5c8','#f5c76a','#ffffff','#d8b9e6'];
    const pieces = Array.from({length: Math.min(92, Math.round(width / 8))}, () => ({x:Math.random()*width,y:-Math.random()*height,w:4+Math.random()*5,h:5+Math.random()*8,v:1.1+Math.random()*2.2,drift:(Math.random()-.5)*1.4,rot:Math.random()*6.2,spin:(Math.random()-.5)*.08,color:colors[Math.floor(Math.random()*colors.length)]}));
    const started = performance.now();
    const stop = () => { stopped = true; activeConfetti = false; cancelAnimationFrame(raf); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', onVisibility); ctx.clearRect(0,0,width,height); };
    const onVisibility = () => { if (document.hidden) stop(); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', resize);
    const draw = now => {
      if (stopped) return;
      ctx.clearRect(0,0,width,height);
      pieces.forEach(piece => {
        piece.y += piece.v; piece.x += piece.drift; piece.rot += piece.spin;
        if (piece.y > height + 12) { piece.y = -12; piece.x = Math.random()*width; }
        ctx.save(); ctx.translate(piece.x,piece.y); ctx.rotate(piece.rot); ctx.fillStyle=piece.color; ctx.fillRect(-piece.w/2,-piece.h/2,piece.w,piece.h); ctx.restore();
      });
      if (now - started > 6200) { stop(); return; }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
  }
  function showCelebration(greeting) {
    applyLocale(greeting.lang);
    byId('app-shell').hidden = true;
    byId('celebration-mode').hidden = false;
    document.title = headingFor(greeting.name) + ' | Bdayora';
    const template = getTemplate(greeting.theme);
    const card = byId('celebration-card');
    card.className = `celebration-card theme-${template.id}`;
    byId('celebration-title').textContent = headingFor(greeting.name);
    byId('celebration-message').textContent = greetingMessage(greeting.message);
    byId('celebration-overline').textContent = text('celebrationOverline');
    const decor = byId('celebration-decor');
    decor.replaceChildren();
    [template.mark, template.category === 'romantic' ? '♡' : '✦', '✧'].forEach(mark => { const span = document.createElement('span'); span.textContent = mark; decor.append(span); });
    if (greeting.themeInvalid) setToast(text('invalidTheme'), 'celebration-toast');
    startConfetti();
  }
  function startGenerator(invalid = false) {
    byId('celebration-mode').hidden = true;
    byId('app-shell').hidden = false;
    const storedLang = preferredLanguage();
    applyLocale(storedLang);
    document.title = 'Free Birthday Wish Link Generator | Create Magical Birthday Surprises — Bdayora';
    if (invalid) window.setTimeout(() => setToast(text('invalidGreeting')), 100);
  }
  async function onGenerate(event) {
    event.preventDefault();
    const name = currentName();
    const message = currentMessage();
    byId('name-error').textContent = '';
    if (!name) { byId('name-error').textContent = text('nameError'); byId('recipient-name').focus(); return; }
    if (countGraphemes(name) > maxName) { byId('name-error').textContent = text('nameTooLong'); byId('recipient-name').focus(); return; }
    if (countGraphemes(message) > maxMessage) { setToast(text('messageTooLong')); byId('birthday-message').focus(); return; }
    const button = byId('generate-button');
    const label = button.querySelector('[data-i18n="generateButton"]');
    const controls = Array.from(byId('wish-form').querySelectorAll('input, textarea, button'));
    const disabledBefore = controls.map(control => control.disabled);
    controls.forEach(control => { control.disabled = true; });
    if (label) label.textContent = text('generating');
    await new Promise(resolve => window.setTimeout(resolve, 280));
    generated = { name, theme: selectedTheme, lang: currentLocale, message };
    const link = buildUrl(name, selectedTheme, currentLocale, message);
    byId('generated-link').value = link;
    byId('result-panel').hidden = false;
    controls.forEach((control, index) => { control.disabled = disabledBefore[index]; });
    if (label) label.textContent = text('generateButton');
    updatePreview();
    byId('result-panel').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
  }
  function resetGenerator() {
    generated = null;
    messageTouched = false;
    selectedTheme = 'pink-hearts';
    activeCategory = 'all';
    byId('recipient-name').value = '';
    byId('birthday-message').value = text('celebrationDefault');
    byId('result-panel').hidden = true;
    byId('name-error').textContent = '';
    byId('toast').textContent = '';
    history.replaceState(null, '', window.location.pathname || '/');
    renderFilters(); renderThemes(); updatePreview();
    byId('recipient-name').focus();
    byId('generator').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }
  function drawDownloadCard() {
    if (!generated) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1200; canvas.height = 1500;
    const ctx = canvas.getContext('2d');
    if (!ctx) { setToast(text('downloadUnsupported', 'Your browser could not create a card image.')); return; }
    const template = getTemplate(generated.theme);
    const style = getComputedStyle(byId('preview-card'));
    const background = style.getPropertyValue('--theme-bg').trim() || '#fff0f6';
    const ink = style.getPropertyValue('--theme-ink').trim() || '#7d315c';
    const accent = style.getPropertyValue('--theme-accent').trim() || '#ec4899';
    ctx.fillStyle = background; ctx.fillRect(0,0,1200,1500);
    const glow = ctx.createRadialGradient(600,500,40,600,520,620); glow.addColorStop(0,'rgba(255,255,255,.76)'); glow.addColorStop(1,'rgba(255,255,255,0)'); ctx.fillStyle=glow;ctx.fillRect(0,0,1200,1500);
    ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=3;ctx.strokeRect(48,48,1104,1404);
    ctx.fillStyle=ink;ctx.textAlign='center';ctx.font='700 30px Poppins, sans-serif';ctx.fillText('bdayora ✦',600,132);
    ctx.fillStyle=accent;ctx.font='700 25px "Nunito Sans", sans-serif';ctx.fillText(strings.birthdayShort || 'Happy Birthday',600,322);
    ctx.fillStyle=accent;ctx.font='64px sans-serif';ctx.fillText(template.mark,600,475);
    ctx.fillStyle=ink;
    const name=generated.name;
    const wrap=(value,maxWidth,face)=>{ctx.font=face;const lines=[];let line='';for(const word of value.split(/\s+/u)){const test=line?`${line} ${word}`:word;if(ctx.measureText(test).width<=maxWidth){line=test;continue;}if(line){lines.push(line);line='';}if(ctx.measureText(word).width<=maxWidth){line=word;continue;}let part='';for(const cluster of graphemes(word)){if(part&&ctx.measureText(part+cluster).width>maxWidth){lines.push(part);part=cluster;}else part+=cluster;}line=part;}if(line)lines.push(line);return lines;};
    let nameFont=72;let nameLines=[];while(nameFont>=20){nameLines=wrap(name,1000,`700 ${nameFont}px Poppins, sans-serif`);if(nameLines.length<=2)break;nameFont-=2;}
    let y=590;ctx.font=`700 ${nameFont}px Poppins, sans-serif`;nameLines.slice(0,2).forEach(line=>{ctx.fillText(line,600,y);y+=nameFont+12;});
    ctx.fillStyle=ink;ctx.globalAlpha=.84;const msg=greetingMessage(generated.message);const msgFont='600 29px "Nunito Sans", sans-serif';const lines=wrap(msg,840,msgFont);ctx.font=msgFont;lines.slice(0,9).forEach(line=>{ctx.fillText(line,600,y+32);y+=38;});ctx.globalAlpha=1;
    ctx.fillStyle='#d6a341';ctx.font='42px sans-serif';ctx.fillText('✦     ✦     ✦',600,1190);
    ctx.fillStyle=ink;ctx.globalAlpha=.72;ctx.font='600 20px "Nunito Sans", sans-serif';ctx.fillText('Made with a little magic · Bdayora',600,1330);ctx.globalAlpha=1;
    canvas.toBlob(blob=>{if(!blob){setToast(text('downloadUnsupported','Your browser could not create a card image.'));return;}const url=URL.createObjectURL(blob);const anchor=document.createElement('a');anchor.href=url;anchor.download=`bdayora-${generated.name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/gu,'') || 'birthday'}.png`;document.body.append(anchor);anchor.click();anchor.remove();URL.revokeObjectURL(url);},'image/png');
  }
  function bindEvents() {
    byId('wish-form').addEventListener('submit', onGenerate);
    const name = byId('recipient-name');
    const message = byId('birthday-message');
    const themeGrid = byId('theme-grid');
    themeGrid.addEventListener('keydown', event => {
      const rtl = document.documentElement.dir === 'rtl';
      const delta = event.key === 'ArrowRight' ? (rtl ? -1 : 1) : event.key === 'ArrowLeft' ? (rtl ? 1 : -1) : event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
      const buttons = Array.from(themeGrid.querySelectorAll('[role="radio"]'));
      if (delta) {
        const current = buttons.indexOf(document.activeElement);
        if (current >= 0 && buttons.length) {
          event.preventDefault();
          buttons[(current + delta + buttons.length) % buttons.length].click();
        }
      } else if ((event.key === 'Home' || event.key === 'End') && buttons.length) {
        event.preventDefault();
        buttons[event.key === 'Home' ? 0 : buttons.length - 1].click();
      }
    });
    name.maxLength = 150; message.maxLength = 720;
    name.addEventListener('input', () => {
      const parts = graphemes(name.value);
      if (parts.length > maxName) { const position = name.selectionStart; name.value = parts.slice(0,maxName).join(''); try { name.setSelectionRange(Math.min(position,name.value.length),Math.min(position,name.value.length)); } catch (_) {} }
      updatePreview();
    });
    message.addEventListener('input', () => {
      messageTouched = true;
      const parts = graphemes(message.value);
      if (parts.length > maxMessage) message.value = parts.slice(0,maxMessage).join('');
      updatePreview();
    });
    byId('language-select').addEventListener('change', event => applyLocale(event.target.value, {persist:true}));
    byId('copy-link').addEventListener('click', () => { if (generated) copyText(byId('generated-link').value); });
    byId('whatsapp-share').addEventListener('click', () => {
      if (!generated) return;
      const url = byId('generated-link').value;
      const shareMessage = `${headingFor(generated.name)}\n${greetingMessage(generated.message)}\n${url}`;
      const target = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
      const anchor = document.createElement('a'); anchor.href = target; anchor.target = '_blank'; anchor.rel = 'noopener noreferrer'; anchor.hidden = true; document.body.append(anchor); anchor.click(); anchor.remove();
    });
    byId('native-share').addEventListener('click', async () => {
      if (!generated) return;
      const payload = {title:headingFor(generated.name),text:greetingMessage(generated.message),url:byId('generated-link').value};
      if (navigator.share) {
        try { await navigator.share(payload); }
        catch (error) { if (error && error.name !== 'AbortError') await copyText(payload.url); }
      } else await copyText(payload.url);
    });
    byId('preview-wish').addEventListener('click', () => { if (generated) window.open(byId('generated-link').value, '_blank', 'noopener,noreferrer'); });
    byId('download-card').addEventListener('click', drawDownloadCard);
    byId('copy-message').addEventListener('click', () => { if (generated) copyText(greetingMessage(generated.message), text('messageCopied')); });
    byId('create-another').addEventListener('click', resetGenerator);
    byId('create-own').addEventListener('click', event => {
      event.preventDefault();
      history.replaceState(null, '', window.location.pathname || '/');
      byId('celebration-mode').hidden = true;
      byId('app-shell').hidden = false;
      resetGenerator();
      window.BDAYORA_LOAD_GENERATOR_ADS?.();
    });
    byId('current-year').textContent = String(new Date().getFullYear());
    document.querySelectorAll('a[href="#generator"]').forEach(link => link.addEventListener('click', () => window.setTimeout(() => name.focus({preventScroll:true}), 350)));
  }

  function init() {
    bindEvents();
    const greeting = parseGreeting();
    if (greeting && !greeting.invalid) showCelebration(greeting);
    else startGenerator(Boolean(greeting && greeting.invalid));
    updatePreview();
  }
  init();
})();
