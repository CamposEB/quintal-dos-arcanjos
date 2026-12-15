# Quintal dos Arcanjos — Landing Page

Website institucional em página única para o **Quintal dos Arcanjos** (Itaipuaçu, RJ):
apresentação do espaço, Day Use, pernoite/hospedagem, eventos, galeria com lightbox,
localização e conversão para WhatsApp.

**Design:** Natural Premium / Organic Modern — verde natural, creme e amarelo suave
inspirados na logo oficial, tipografia editorial (Fraunces + Manrope) e microinterações suaves.

**Site publicado:** https://camposeb.github.io/quintal-dos-arcanjos/ (GitHub Pages)

## Como executar

Não há build. Sirva a pasta raiz com qualquer servidor estático:

```powershell
# PowerShell (Python)
python -m http.server 8080
# depois abra http://localhost:8080
```

Ou simplesmente abra `index.html` no navegador (os módulos JS exigem servidor
local em alguns navegadores — prefira o servidor acima).

## Estrutura

```text
index.html                 Estrutura semântica, SEO e importação de CSS/JS
assets/
  images/                  Fotos otimizadas em WebP (recortes limpos dos originais)
    logo.webp              Logo oficial com fundo transparente (recorte circular)
    hero.webp (fachada), fachada.webp, pergolado.webp, pergolado-detalhe.webp,
    noite.webp, eventos-decor.webp, eventos-rosa.webp, churrasqueira.webp,
    cozinha.webp, acomodacoes.webp, piscina-criancas.webp
    galeria/               galeria-01.webp … galeria-10.webp (só fotos reais)
  originals/               Entrada das fotos do proprietário (ver LEIA-ME.md)
  (arquivos originais do cliente permanecem na raiz de assets/)
scripts/
  prepare-images.py        Converte assets/originals/ -> assets/images/*.webp
css/
  reset.css  variables.css  global.css  layout.css
  components.css  animations.css  responsive.css
  sections/  header, hero, about, structure, day-use, accommodation,
             events, gallery, experiences, instagram, location, contact, footer
js/
  main.js        Inicialização
  navigation.js  Header fixo, menu mobile, link ativo
  gallery.js     Galeria + lightbox (teclado e swipe)
  animations.js  Animações de entrada (IntersectionObserver)
  whatsapp.js    Links wa.me com mensagens personalizadas (data-whatsapp)
  utils.js       Utilidades
```

## Receber as fotografias originais do proprietário

Todas as imagens exibidas são **fotografias reais do estabelecimento** (nenhuma
arte promocional, imagem de banco ou ilustração). As atuais vieram dos arquivos
fornecidos em `assets/` (posts/stories do Instagram oficial): quando a foto
estava dentro de uma arte, usou-se somente a área fotográfica, sem textos ou
banners, e sem alterar o ambiente.

**Substituição sem tocar no site:** basta colocar o arquivo original em
`assets/originals/` com o nome-base do alvo (ex.: `hero.jpg`, `noite.heic`)
e rodar:

```powershell
python scripts/prepare-images.py        # requer Pillow: pip install Pillow
python scripts/prepare-images.py --dry-run   # só mostra o plano, sem gravar
```

O script grava `assets/images/<mesmo nome>.webp` preservando as proporções
(**nenhum corte** é feito), corrigindo a orientação EXIF de fotos de celular,
sem ampliar imagens menores que o máximo e sem recomprimir em excesso
(WebP qualidade 85). Ele também sincroniza as cópias da galeria
(`piscina-criancas.webp` → `galeria-09.webp`; `acomodacoes.webp` →
`galeria-10.webp`) e imprime as novas dimensões. Como todos os contêineres
já têm `aspect-ratio` fixo + `object-fit: cover` e os `<img>` têm
`width`/`height`, a troca **não causa layout shift** e **dispensa qualquer
alteração em HTML, CSS ou JavaScript**.

### Arquivos preparados para substituição

| Arquivo | Fotografia necessária | Onde aparece | Resolução recomendada | Enquadramento |
|---|---|---|---|---|
| `hero.webp` (hoje 1231×999) | Fachada ou área externa ampla — a "primeira impressão" | Hero `#inicio` (tela cheia) e imagem de compartilhamento | mín. 1920×1080; ideal 2560×1440 | Horizontal 16:9; assunto no centro (o cover corta as bordas no mobile) |
| `fachada.webp` (hoje 1224×828) | Fachada com palmeiras, telhado e jardim | "O Espaço" `#espaco` (moldura em arco) e fundo de `#contato` | mín. 1200×1400 | Vertical/quase quadrado; casa e palmeira centralizadas (laterais podem ser cortadas) |
| `piscina-criancas.webp` (hoje 642×650) | Crianças/família na piscina em momento de lazer | Day Use `#day-use`, card Festas infantis `#eventos`, `galeria-09` | mín. 1600×1200 | Horizontal; pessoas no centro e piscina visível (o card de eventos corta topo/base) |
| `churrasqueira.webp` (hoje 472×366) | Churrasqueira de tijolos / fogão a lenha | Experiências `#experiencias` (foto pequena sobreposta) | mín. 1200×900 | Horizontal 4:3; forno/churrasqueira no centro do quadro |
| `acomodacoes.webp` (hoje 360×198) | Quarto de hospedagem limpo e arrumado | Pernoite `#pernoite` (miniatura) e `galeria-10` | mín. 1600×1067 | Horizontal; cama em destaque, sem pessoas cortadas nas bordas |
| `cozinha.webp` (hoje 360×189) | Cozinha equipada das acomodações | Pernoite `#pernoite` (miniatura) | mín. 1600×1067 | Horizontal; bancada/pia visíveis |
| `pergolado.webp` (hoje 950×234) | Pergolado de madeira com gramado | Card Confraternizações `#eventos` e `galeria-06` | mín. 1920×1080 | Horizontal/panorâmica; pergolado ocupando bem o quadro |
| `pergolado-detalhe.webp` (hoje 411×403) | Detalhe do pergolado / área externa | Experiências `#experiencias` (foto principal) | mín. 1600×1280 | Horizontal ou quadrado; estrutura no centro |
| `noite.webp` (hoje 663×630) | Pergolado/área externa à noite, com iluminação quente | Pernoite `#pernoite` (foto principal), card Eventos particulares e `galeria-04` | mín. 1200×1350 | Vertical/quadrado (a moldura do Pernoite é alta); luzes do pergolado no terço superior e centro preservado p/ o corte do card |

**Ainda sem foto limpa no acervo** (entregar depois, como arquivos novos):
salão de TV (hoje só há o salão de jogos na galeria) e uma foto ampla das
piscinas (o recorte de story atual é pequeno). Para foto nova na galeria,
adicione `assets/images/galeria/galeria-XX.webp` e um novo
`<button class="gallery__item">` em `#galeria` (o lightbox lê a galeria
automaticamente) e mantenha o `alt` atualizado.

## Publicação (GitHub Pages)

- Repositório: https://github.com/CamposEB/quintal-dos-arcanjos
- Pages: **Settings → Pages → Branch `main` / (root)** — a cada push na `main`
  o site é republicado automaticamente.
- As meta tags de compartilhamento são **absolutas** no `index.html`
  (`canonical`, `og:url`, `og:image`, `twitter:image` e o `image` do JSON-LD),
  apontando para `https://camposeb.github.io/quintal-dos-arcanjos/`. A imagem
  exibida ao compartilhar o link é um JPG 1200×630 leve (~181 KB).
  A capa antiga (`assets/images/og-image.png`, 1672×941, 3 MB) era pesada
  demais: o WhatsApp/Facebook não exibiam a foto no preview mesmo após o
  Facebook Debugger. **Atenção:** a capa atual está hospedada
  temporariamente fora do repo (link expira em 17/12/2026) porque o envio
  automatizado só sobe arquivos de texto. Migração permanente: salvar
  `og-capa.jpg` em `assets/images/og-capa.jpg`, trocar as URLs de
  `og:image`/`twitter:image`/JSON-LD para
  `https://camposeb.github.io/quintal-dos-arcanjos/assets/images/og-capa.jpg`
  e rodar o Facebook Debugger na URL do site. Se o site mudar de domínio,
  atualize essas URLs.
- Atualizar o site: `git add .`, `git commit -m "..."`, `git push origin main`.
- Os arquivos brutos do cliente (downloads do Instagram em `assets/` e os
  originais em `assets/originals/`) ficam fora do Git pelo `.gitignore`;
  o publicado é o conteúdo de `assets/images/`.

## Personalização rápida

- **Cores/fontes:** `css/variables.css`
- **WhatsApp:** número em `js/whatsapp.js` (`WHATSAPP_NUMBER`) e mensagens por
  botão no atributo `data-whatsapp` do `index.html`
- **Endereço/mapa:** seção `#localizacao` no `index.html`
- **Textos:** diretamente nas seções do `index.html` (não há preços inventados;
  dúvidas comerciais direcionam ao WhatsApp, conforme briefing)

## Funcionalidades

Navegação por âncoras com header fixo adaptável, menu mobile, galeria com
lightbox acessível, animações suaves de entrada, botão flutuante de WhatsApp,
mapa do Google incorporado, SEO/Open Graph/JSON-LD, foco visível para teclado
e suporte a `prefers-reduced-motion`.
