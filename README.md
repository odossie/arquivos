# Arquivos O Dossiê

Landing page dos quatro arquivos: https://arquivos-o-dossie.vercel.app

- A raiz é a página pronta (HTML estático). A Vercel publica a cada push em `main`.
- `fonte/` é o projeto editável (Vite, GSAP, Lenis), feito sobre a estrutura do template Akari. Para mudar a página: copie `img/`, `video/`, `frames/` e `og.jpg` para `fonte/public/`, rode `npm install` e `npm run build` em `fonte/` e leve o conteúdo de `dist/` para a raiz.
- `fonte/cena-3d/` tem os scripts da cena das folhas (three.js).
- Preços, links de checkout e ID do Pixel ficam no bloco CONFIGURAÇÃO do `index.html`.
