import '@fontsource-variable/archivo/wdth.css';
import './styles/tokens.css';
import './styles/base.css';
import './sections/nav.css';
import './sections/hero.css';
import './sections/secoes.css';
import './sections/dossie.css';
import './estilo.js';

import { intro } from './motion/intro.js';
import { entrada } from './motion/entrada.js';
import { titulo } from './motion/titulo.js';
import { lenis } from './motion/rolagem.js';
import { nav } from './motion/nav.js';
import { palco } from './motion/palco.js';
import { barra } from './motion/barra.js';
import { secoes } from './motion/secoes.js';
import { trilho } from './motion/trilho.js';

const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
history.scrollRestoration = 'manual';
const alvo = location.hash.length > 1 && location.hash !== '#inicio' ? document.getElementById(location.hash.slice(1)) : null;
scrollTo(0, 0);

nav();
barra();
secoes({ reduzido });
trilho();
// o corpo do título depende da fonte: mede antes da UI entrar
const fonte = document.fonts.load('300 100px "Archivo Variable"').catch(() => {});
intro({
  reduzido,
  direto: !!alvo,
  aoParar: async () => {
    await fonte;
    titulo();
    entrada({ reduzido, direto: !!alvo });
    palco({ reduzido, direto: !!alvo });
    if (alvo) requestAnimationFrame(() => {
      const y = alvo.getBoundingClientRect().top + scrollY;
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y);
    });
  },
});
