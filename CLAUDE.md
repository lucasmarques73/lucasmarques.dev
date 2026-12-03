# lucasmarques.dev

Site pessoal de Lucas Marques: Next.js 14 (App Router) + Tailwind, conteúdo em Markdown.

## Mapa do código

- `markdown/` — conteúdo. `posts/`, `projects/` e `pages/` (about, 404). Frontmatter: `title`, `description`, `date`, `image`, `category`, `tags`. Todo projeto tem screenshot ou diagrama em `image` (proporção 3:2); só os com `featured: true` aparecem na home.
- `src/content/` — camada de conteúdo. Único lugar que lê `markdown/`.
  - `getXSummary(ies)` só lê frontmatter (listas, metadados, sitemap).
  - `getX` também converte Markdown em HTML (só nas páginas de item).
  - Item inexistente devolve `null`; a página chama `notFound()`.
  - `markdown.ts` é o pipeline remark/rehype. Para mudar o HTML gerado, adicione ou ajuste um plugin rehype ali.
  - `rehype-highlight.ts` realça código no build (highlight.js). Não há JavaScript de realce no navegador.
- `src/config/site.ts` — nome, URL, e-mail, navegação e redes. Componentes leem daqui.
- `src/config/profile.ts` — textos da home: título, números, diagrama, experiência e stack.
- `src/lib/metadata.ts` — `buildMetadata()`. Toda página usa; não monte `openGraph` à mão.
- `src/components/` — primitivas: `Container` (largura), `Eyebrow`, `SectionHeading`, `ButtonLink`, `BackLink`, `LangBadge`, `Notice`, `Prose` (HTML do Markdown), `ContentHeader`. Home: `Hero`, `EventDiagram`, `ExperienceSection`, `ProjectsSection`/`ProjectGrid`/`ProjectCard`, `StackSection`, `ContactSection`. Blog: `PostList`. `Header` e `Footer` ficam no layout.

## Regras de layout

- Cores e fontes são tokens em `src/app/globals.css` (`--color-*`, `--font-*`), mapeados em `tailwind.config.ts`. Use `bg-surface`, `text-muted`, `border-line`, `font-sans` etc. Não use cores literais do Tailwind (`bg-gray-100`, `text-slate-400`) nem hex em componentes.
- A cor do texto vindo de Markdown (classe `prose`) usa os tokens `--color-prose-*`.
- Foco do teclado: anel global `:focus-visible` (`--color-focus`). Não use `outline: none`; sobre fundo escuro, acrescente `focus-visible:outline-inverse`.
- Largura da coluna: só em `Container` (`size="wide"` ou `"reading"`). Navegação e redes: só em `siteConfig`.
- Ao criar um componente que repete um padrão visual, extraia uma primitiva em `src/components/` em vez de copiar classes.

## Conteúdo

- Novo post: arquivo `markdown/posts/<slug>.md`. O slug vira a URL (`/<slug>`) e só aceita letras, números e hífen.
- Não há CMS. Edição é direta nos arquivos.
- A home é TSX (dados em `src/config/profile.ts`). O about continua em Markdown: o corpo de `markdown/pages/about.md` é cópia do `readme.md` do repo `resume`, que abre um PR automático aqui com o texto e o PDF. Edite lá; aqui, só o frontmatter.
- Nos projetos, `<!-- TODO: revisar -->` marca texto de rascunho ainda não confirmado pelo autor. O comentário não aparece na página, mas vai no HTML.
- Posts estão em pt-BR: páginas de post e lista marcam `lang="pt-BR"` e mostram o selo PT-BR.
- Animações e o diagrama do hero têm CSS próprio no fim de `globals.css`.
- Geist e Geist Mono são hospedadas no próprio site pelo pacote `geist`: `layout.tsx` só liga as variáveis `--font-geist-*`; a escolha da fonte fica em `--font-sans` e `--font-mono` (`globals.css`).
- A imagem social (`src/app/api/og`) usa `public/fonts/Geist-SemiBold.ttf` e repete os tokens de cor em constantes, porque `ImageResponse` não lê variáveis CSS.

## Verificação

- `npm run lint` e `npm run build` antes de abrir PR. O build gera todas as páginas estáticas; um erro de conteúdo aparece ali.
