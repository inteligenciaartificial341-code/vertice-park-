/* VÉRTICE PARK — trilha sonora, vídeo do portal, cards e páginas imersivas */
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { mundos, atracoes, blocos, img } = window.VERTICE;

  /* ---------- Trilha sonora ---------- */
  const VOLUME = 0.32; // volume confortável: presente, sem dominar a experiência
  const music = $('[data-music]');
  const soundBtn = $('[data-sound]');
  let wantsSound = false;
  let fadeTimer;

  const fadeTo = (target, ms = 1800) => {
    clearInterval(fadeTimer);
    const steps = 30, start = music.volume, delta = (target - start) / steps;
    let i = 0;
    fadeTimer = setInterval(() => {
      i += 1;
      music.volume = Math.min(1, Math.max(0, start + delta * i));
      if (i >= steps) { clearInterval(fadeTimer); if (target === 0) music.pause(); }
    }, ms / steps);
  };
  const setSoundUI = on => {
    soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.setAttribute('aria-label', on ? 'Silenciar trilha sonora' : 'Ativar trilha sonora');
  };
  const playMusic = () => {
    wantsSound = true;
    setSoundUI(true);
    music.volume = 0;
    music.play().then(() => fadeTo(VOLUME)).catch(() => { wantsSound = false; setSoundUI(false); });
  };
  const stopMusic = () => { wantsSound = false; setSoundUI(false); fadeTo(0, 600); };
  soundBtn.addEventListener('click', () => (wantsSound ? stopMusic() : playMusic()));

  // Pausa quando a aba fica oculta e retoma ao voltar.
  document.addEventListener('visibilitychange', () => {
    if (!wantsSound) return;
    if (document.hidden) music.pause();
    else music.play().catch(() => {});
  });

  /* ---------- Portal de entrada ---------- */
  const gate = $('[data-gate]');
  const closeGate = withSound => {
    if (withSound) playMusic();
    gate.classList.add('is-out');
    document.body.classList.remove('trava');
    setTimeout(() => gate.remove(), 1000);
    route();
  };
  document.body.classList.add('trava');
  $('[data-gate-enter]').addEventListener('click', () => closeGate(true));
  $('[data-gate-silent]').addEventListener('click', () => closeGate(false));
  $('[data-gate-enter]').focus();

  /* ---------- Vídeo do portal ---------- */
  const video = $('[data-hero-video]');
  if (reduceMotion) { video.removeAttribute('autoplay'); video.pause(); }
  const playVideo = () => { if (!reduceMotion) video.play().catch(() => {}); };

  /* ---------- Cards de atrações, eventos e digital ---------- */
  const card = (href, nome, foto, alt) => foto
    ? `<a class="card" href="${href}"><img src="assets/thumb/${foto}.webp" alt="${alt}" loading="lazy" width="560" height="315"><span>${nome}</span></a>`
    : `<a class="card card-sem-foto" href="${href}"><i aria-hidden="true"></i><em>Imagem em produção</em><span>${nome}</span></a>`;
  $$('[data-grid]').forEach(grid => {
    const tipo = grid.dataset.grid;
    grid.innerHTML = tipo === 'atracao'
      ? atracoes.map(a => card(`#atracao-${a.id}`, a.nome, a.foto, a.alt)).join('')
      : blocos[tipo].map(([id, nome, foto, , alt]) => card(`#${tipo}-${id}`, nome, foto, alt)).join('');
  });

  /* ---------- Menu ---------- */
  const toggle = $('[data-menu-toggle]');
  const nav = $('[data-nav]');
  const closeMenu = () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = 'Menu'; };
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Fechar' : 'Menu';
  });
  $$('a', nav).forEach(a => a.addEventListener('click', closeMenu));

  // Destaca no menu a seção visível.
  if ('IntersectionObserver' in window) {
    const links = $$('a', nav);
    const spy = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === `#${e.target.id}`));
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['inicio', 'mundos', 'atracoes', 'eventos', 'digital', 'sobre'].forEach(id => spy.observe(document.getElementById(id)));
  }

  /* ---------- Páginas imersivas ---------- */
  const panel = $('[data-panel]');
  const body = $('[data-panel-body]');
  const bg = $('[data-panel-bg]');
  let openedFromPage = false;
  let lastFocus = null;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const galeria = (fotos, cor) => `
    <section class="im-secao"><h3>Galeria conceitual</h3>
      <div class="im-galeria">${fotos.map(([f, legenda], i) =>
        `<button type="button" data-foto="${f}" data-alt="${esc(legenda)}" aria-current="${i === 0}"><img src="assets/thumb/${f}.webp" alt="" loading="lazy"><small>${esc(legenda)}</small></button>`
      ).join('')}</div></section>`;
  const aviso = '<p class="im-aviso">Vértice Park é um conceito em desenvolvimento. Imagens ilustrativas; atrações, tecnologias e formatos ainda serão definidos e não estão em operação.</p>';

  const viewMundo = m => {
    const i = mundos.indexOf(m);
    const prev = mundos[(i + mundos.length - 1) % mundos.length];
    const next = mundos[(i + 1) % mundos.length];
    return `
      <header class="im-hero"><img data-im-foto src="${img(m.capa)}" alt="${esc(m.alt)}">
        <div class="im-titulo"><span class="im-tag">${m.tag}</span>
          <h2 id="imersao-titulo"><small>Vértice</small>${m.nome}</h2><p>${m.chamada}</p></div></header>
      <div class="im-corpo">
        <div class="im-texto"><div><h3>O que é este mundo</h3><p>${m.intro}</p></div>
          <div><h3>Como seria a sua jornada</h3><p>${m.jornada}</p></div></div>
        ${emEstudo(m)}
        ${m.galeria.length > 1 ? galeria(m.galeria) : ''}
        <nav class="im-nav" aria-label="Outros mundos">
          <a class="btn" href="#mundo-${prev.id}" data-replace>← Vértice ${prev.nome}</a>
          <a class="btn" href="#mundo-${next.id}" data-replace>Vértice ${next.nome} →</a></nav>
        ${aviso}
      </div>`;
  };

  // Atrações com recomendação de mundo: aparecem no mundo, sempre marcadas como pendentes.
  const emEstudo = m => {
    const lista = atracoes.filter(a => a.mundo === m.id);
    if (!lista.length) return '';
    return `<section class="im-secao"><h3>Em estudo para este mundo</h3>
      <p class="im-pendente">Recomendação do projeto, ainda pendente de validação. A distribuição definitiva das atrações não foi aprovada.</p>
      <ul class="im-itens">${lista.map(a => `<li><strong><a href="#atracao-${a.id}">${a.nome}</a></strong><span>${a.texto}</span></li>`).join('')}</ul></section>`;
  };
  const nomeMundo = id => `Vértice ${mundos.find(x => x.id === id).nome}`;

  const viewAtracao = a => {
    const fotos = a.galeria || (a.foto ? [[a.foto, a.nome]] : []);
    const local = a.mundo
      ? `Mundo recomendado: <a href="#mundo-${a.mundo}">${nomeMundo(a.mundo)}</a> — <strong>pendente de validação</strong>.`
      : 'Associação a um mundo: <strong>pendente de validação</strong>.';
    const rel = a.relacao ? `<p class="im-relacao">${a.relacao[1]} <a href="#atracao-${a.relacao[0]}">Ver ${atracoes.find(x => x.id === a.relacao[0]).nome} →</a></p>` : '';
    const hero = a.foto
      ? `<img data-im-foto src="${img(a.foto)}" alt="${esc(a.alt)}">`
      : '<div class="im-arte" aria-hidden="true"><i></i><i></i><i></i></div>';
    return `
    <header class="im-hero">${hero}
      <div class="im-titulo"><span class="im-tag">Atração do portal</span><h2 id="imersao-titulo">${a.nome}</h2>
        ${a.foto ? '' : '<p>Imagem conceitual em produção</p>'}</div></header>
    <div class="im-corpo">
      <div class="im-texto"><div><h3>O que é</h3><p>${a.texto}</p>${rel}</div>
        <div><h3>Onde fica</h3><p>${local}</p></div></div>
      ${fotos.length > 1 ? galeria(fotos) : ''}
      ${aviso}
    </div>`;
  };

  const rotulos = { evento: 'Evento', digital: 'Ecossistema digital' };
  const viewBloco = (tipo, [, nome, foto, texto, alt, extras = []]) => `
    <header class="im-hero"><img data-im-foto src="${img(foto)}" alt="${esc(alt)}">
      <div class="im-titulo"><span class="im-tag">${rotulos[tipo]}</span><h2 id="imersao-titulo">${nome}</h2></div></header>
    <div class="im-corpo">
      <div class="im-texto"><div><h3>O que é</h3><p>${texto}</p></div></div>
      ${extras.length ? galeria([[foto, nome], ...extras.map(f => [f, nome])]) : ''}
      ${aviso}
    </div>`;

  const viewIngressos = () => `
    <header class="im-hero"><img data-im-foto src="assets/media/portal-poster.webp" alt="Portal de entrada do Vértice Park">
      <div class="im-titulo"><span class="im-tag">Ingressos</span><h2 id="imersao-titulo">Em breve</h2></div></header>
    <div class="im-corpo"><div class="im-texto"><div><h3>Ainda não há venda</h3>
      <p>O Vértice Park está em fase de concepção. Não existem ingressos, preços ou datas de abertura definidos. Quando houver, esta será a porta de entrada oficial.</p></div></div>${aviso}</div>`;

  const parse = hash => {
    // Endereços no formato #tipo-id (ex.: #mundo-cosmos, #atracao-robot-arena).
    const [, tipo, id] = hash.match(/^#(mundo|atracao|evento|digital|info)-(.+)$/) || [];
    if (tipo === 'mundo') { const m = mundos.find(x => x.id === id); return m && { html: viewMundo(m), cor: m.cor, foto: img(m.capa) }; }
    if (tipo === 'atracao') {
      const a = atracoes.find(x => x.id === id);
      return a && { html: viewAtracao(a), foto: a.foto ? img(a.foto) : 'assets/media/portal-poster.webp', cor: a.mundo ? mundos.find(x => x.id === a.mundo).cor : null };
    }
    if (blocos[tipo]) { const b = blocos[tipo].find(x => x[0] === id); return b && { html: viewBloco(tipo, b), foto: img(b[2]) }; }
    if (tipo === 'info' && id === 'ingressos') return { html: viewIngressos(), foto: 'assets/media/portal-poster.webp' };
    return null;
  };

  const setInert = on => $$('body > header, body > main, body > footer').forEach(el => { el.inert = on; });
  const openPanel = view => {
    if (panel.hidden) lastFocus = document.activeElement;
    body.innerHTML = view.html;
    panel.style.setProperty('--c', view.cor || '#8B5CF6');
    bg.style.backgroundImage = `url('${view.foto}')`;
    panel.hidden = false;
    panel.scrollTop = 0;
    panel.classList.remove('is-in'); void panel.offsetWidth; panel.classList.add('is-in');
    document.body.classList.add('trava');
    setInert(true);
    video.pause();
    body.focus({ preventScroll: true });
  };
  const hidePanel = () => {
    if (panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove('trava');
    setInert(false);
    playVideo();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };

  function route() {
    if (document.body.contains(gate) && !gate.classList.contains('is-out')) return;
    const view = parse(location.hash);
    if (view) openPanel(view); else hidePanel();
  }

  // Cliques em links de páginas imersivas.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && parse(a.getAttribute('href'))) {
      if (a.hasAttribute('data-replace')) { e.preventDefault(); location.replace(a.getAttribute('href')); return; }
      if (panel.hidden) openedFromPage = true;
    }
    const foto = e.target.closest('[data-foto]');
    if (foto) {
      const hero = $('[data-im-foto]', body);
      if (!hero) return;
      hero.src = img(foto.dataset.foto);
      hero.alt = foto.dataset.alt;
      $$('[data-foto]', body).forEach(b => b.setAttribute('aria-current', String(b === foto)));
      panel.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  });

  const closePanel = () => {
    if (openedFromPage) { openedFromPage = false; history.back(); }
    else { history.replaceState(null, '', location.pathname + location.search); hidePanel(); }
  };
  $('[data-panel-close]').addEventListener('click', closePanel);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!panel.hidden) closePanel(); else closeMenu();
  });
  addEventListener('hashchange', route);
})();
