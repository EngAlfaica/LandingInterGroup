/* =========================================================
   hero.js — interacções do hero (carregar DEPOIS do script.js)
   1) luz vermelha que segue o rato  2) contadores animados
   ========================================================= */
(function () {
  const hero = document.querySelector('.hero2');
  if (!hero) return;

  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 1. Luz que segue o rato (só em ecrãs com rato) ---- */
  if (!reduzir && window.matchMedia('(hover: hover)').matches) {
    let ocupado = false;
    hero.addEventListener('mousemove', (e) => {
      if (ocupado) return;           // no máximo 1 actualização por frame
      ocupado = true;
      requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
        ocupado = false;
      });
    });
  }

  /* ---- 2. Contadores: sobem de 0 até ao valor quando ficam visíveis ---- */
  const numeros = hero.querySelectorAll('.stat b[data-alvo]');

  function animar(el) {
    const alvo = Number(el.dataset.alvo);
    const sufixo = el.dataset.sufixo || '';
    if (reduzir || el.dataset.formato === 'ano') {   // o ano fica fixo
      el.textContent = alvo + sufixo;
      return;
    }
    const duracao = 1200, inicio = performance.now();
    (function passo(agora) {
      const t = Math.min((agora - inicio) / duracao, 1);
      const suave = 1 - Math.pow(1 - t, 3);          // abranda no fim
      el.textContent = Math.round(alvo * suave) + sufixo;
      if (t < 1) requestAnimationFrame(passo);
    })(inicio);
  }

  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (en.isIntersecting) { animar(en.target); obs.unobserve(en.target); }
    });
  }, { threshold: 0.6 });
  numeros.forEach((n) => obs.observe(n));
})();