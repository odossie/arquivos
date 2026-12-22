// Palco: a sequência do topo toca sozinha ao abrir. A intro (folhas → Protocolo) para no hero; o título fica o tempo de
// ler, volta para trás do arquivo, e o filme faz nascer os outros três. A página rola livre o tempo todo.
// - O 1º quadro do filme casa com o último da intro: ele entra por cima numa fusão curta.
// - Movimento reduzido: sem quadros, os quatro arquivos entram num fade.
// - Link direto para uma seção: o palco já nasce no último quadro.
import { saiHero, entraSabores } from './entrada.js';
import { filme } from './filme.js';
import { lenis } from './rolagem.js';

const LEITURA = 3600;  // ms do título na tela (a entrada dele leva 1,7 s)
const LIMITE = 9000;   // ms: em rede lenta, o filme não espera mais do que isso
const SAEM = 0.45;     // s: as palavras voltam para trás do arquivo antes de o filme andar
const DURA = 3.8;      // s: do 1º quadro aos quatro arquivos
const limita = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = (a, b, x) => { const t = limita((x - a) / (b - a)); return t * t * (3 - 2 * t); };

export function palco({ reduzido, direto }) {
  const seção = document.querySelector('[data-palco]');
  const hero = seção.querySelector('[data-hero]');
  const tela = hero.querySelector('[data-sabores-tela]');
  const quadro = hero.querySelector('[data-sabores-quadro]');
  const largo = hero.querySelector('[data-largo]');
  const sabores = hero.querySelector('[data-sabores]');
  const latas = [...hero.querySelectorAll('.lata')];
  const véus = [...hero.querySelectorAll('[data-veu]')];
  const emPé = matchMedia('(max-aspect-ratio: 4/5)').matches;
  const sufixo = emPé ? '-celular' : '';

  const f = reduzido ? null : filme({ canvas: tela, base: `./frames/arquivos${sufixo}`, total: emPé ? 60 : 120 });
  if (reduzido) quadro.src = `./img/arquivos${sufixo}.jpg`;
  // no celular, o quadrado encolhe até caber na largura com 6 px de folga de cada lado
  const sFim = () => (emPé ? 1 : Math.min(1, (innerWidth - 32) / (largo.offsetWidth * 0.76)));
  hero.style.setProperty('--s', sFim());

  addEventListener('resize', () => { hero.style.setProperty('--s', sFim()); if (acabou && !emPé) hero.style.setProperty('--s-video', sFim()); }, { passive: true });

  // ---------- a sequência, por tempo ----------
  let estado = 'hero';  // hero | filme | sabores
  function vai(novo) {
    if (novo === estado) return;
    const antes = estado;
    estado = novo;
    hero.dataset.estado = novo;
    if (antes === 'hero') saiHero({ reduzido });
    if (novo === 'sabores') entraSabores({ reduzido });
  }
  function pinta(cobre, p) {
    if (f) { tela.style.opacity = cobre; f.mostra(Math.round(p * (f.total - 1))); }
    else quadro.style.opacity = cobre;
    hero.classList.toggle('em-sabores', cobre >= 1);
    if (!emPé) hero.style.setProperty('--s-video', reduzido ? sFim() : 1 + (sFim() - 1) * suave(0, 0.5, p));
  }
  let rodando = false, acabou = false;
  function termina() { acabou = true; pinta(1, 1); vai('sabores'); }
  function toca() {
    if (rodando || acabou) return;
    rodando = true;
    vai('filme');
    let s = 0, antes = performance.now();  // s: tempo da cena; com a aba escondida ou o navegador engasgado, ela espera
    const passo = agora => {
      if (acabou) return;
      s += Math.min(0.05, (agora - antes) / 1000);
      antes = agora;
      const p = reduzido ? 1 : limita((s - SAEM) / DURA);
      pinta(reduzido ? limita(s / 0.6) : limita((s - 0.1) / 0.25), p);
      if (s >= SAEM + (reduzido ? 0.4 : DURA)) termina();
      else requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }
  const espera = ms => new Promise(ok => setTimeout(ok, ms));
  if (direto) (f ? f.primeiro : Promise.resolve()).then(termina);
  else (async () => {
    // o título fica na tela o bastante para ler; o filme começa com os quadros já baixados (ou depois de LIMITE)
    await Promise.all([espera(LEITURA), f ? Promise.race([f.pronto, espera(LIMITE)]) : null]);
    // o botão do título não some debaixo do mouse nem do foco do teclado
    const cta = hero.querySelector('[data-entra="botao"]');
    while (!acabou && cta.matches(':hover, :focus-visible')) await espera(250);
    toca();
  })();

  // ---------- foco numa lata: as outras escurecem, o nome acende ----------
  function foca(sabor) {
    if (estado !== 'sabores') sabor = null;
    sabores.classList.toggle('tem-foco', !!sabor);
    latas.forEach(l => l.classList.toggle('is-foco', l.dataset.sabor === sabor));
    véus.forEach(v => v.classList.toggle('is-apagada', !!sabor && v.dataset.veu !== sabor));
  }
  latas.forEach(l => {
    const s = l.dataset.sabor;
    l.addEventListener('pointerenter', e => e.pointerType === 'mouse' && foca(s));
    l.addEventListener('pointerleave', e => e.pointerType === 'mouse' && foca(null));
    l.addEventListener('focus', () => foca(s));
    l.addEventListener('blur', () => foca(null));
  });

  // ---------- links: "arquivos" sobe até os quatro (e adianta o filme, se ainda não chegou), a marca volta ao topo ----------
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#sabores"], a[href="#inicio"]');
    if (!a) return;
    e.preventDefault();
    if (a.getAttribute('href') === '#sabores') termina();
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else scrollTo({ top: 0, behavior: 'instant' });
  });
}
