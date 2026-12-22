// Nav: menu em tela cheia no celular e o "hover" do toque.

export function nav() {
  menu();
  toque();
}

function menu() {
  const botao = document.querySelector('.nav__abre');
  const el = document.querySelector('[data-menu]');
  if (!botao || !el) return;
  let fecha = 0;
  const abre = sim => {
    clearTimeout(fecha);
    botao.setAttribute('aria-expanded', String(sim));
    botao.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu');
    document.documentElement.classList.toggle('com-menu', sim);
    if (sim) {
      el.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-aberto')));
    } else {
      el.classList.remove('is-aberto');
      fecha = setTimeout(() => { el.hidden = true; }, 450);
    }
  };
  botao.addEventListener('click', () => abre(el.hidden));
  el.querySelectorAll('a').forEach(a => a.addEventListener('click', () => abre(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !el.hidden) { abre(false); botao.focus(); } });
}

// No toque não há hover: o elemento tocado acende por 600 ms (link, botão, seta)
function toque() {
  if (!document.documentElement.classList.contains('toque')) return;
  document.addEventListener('touchstart', e => {
    const alvo = e.target.closest('.link, .botao, .seta');
    if (!alvo) return;
    alvo.classList.add('is-tocado');
    setTimeout(() => alvo.classList.remove('is-tocado'), 600);
  }, { passive: true });
}
