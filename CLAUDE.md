# lucasmarques.dev

Site pessoal de Lucas Marques: Next.js 14 (App Router) + Tailwind, conteúdo em Markdown.

## Mapa do código

- `markdown/` — conteúdo. `posts/`, `projects/` e `pages/` (home, about, 404). Frontmatter: `title`, `description`, `date`, `image`, `category`, `tags`.
- `src/content/` — camada de conteúdo. Único lugar que lê `markdown/`.
  - `getXSummary(ies)` só lê frontmatter (listas, metadados, sitemap).
  - `getX` também converte Markdown em HTML (só nas páginas de item).
  - Item inexistente devolve `null`; a página chama `notFound()`.
  - `markdown.ts` é o pipeline remark/rehype. Para mudar o HTML gerado, adicione ou ajuste um plugin rehype ali.
  - `rehype-highlight.ts` realça código no build (highlight.js). Não há JavaScript de realce no navegador.
- `src/config/site.ts` — nome, URL, navegação e redes. Componentes leem daqui.
- `src/lib/metadata.ts` — `buildMetadata()`. Toda página usa; não monte `openGraph` à mão.
- `src/components/` — `Container` (largura da coluna), `Prose` (renderiza o HTML do Markdown), `CardLink`, `Notice`, `ContentHeader`, `Header`, `Footer`.

## Regras de layout

- Cores e fontes são tokens em `src/app/globals.css` (`--color-*`, `--font-*`), mapeados em `tailwind.config.ts`. Use `bg-surface`, `text-muted`, `border-line`, `font-sans` etc. Não use cores literais do Tailwind (`bg-gray-100`, `text-slate-400`) nem hex em componentes.
- A cor do texto vindo de Markdown (classe `prose`) usa os tokens `--color-prose-*`.
- Largura da coluna principal: só em `Container`. Navegação e redes: só em `siteConfig`.
- Ao criar um componente que repete um padrão visual, extraia uma primitiva em `src/components/` em vez de copiar classes.

## Conteúdo

- Novo post: arquivo `markdown/posts/<slug>.md`. O slug vira a URL (`/<slug>`) e só aceita letras, números e hífen.
- Não há CMS. Edição é direta nos arquivos.
- A home e o about ainda são Markdown. Mudanças de layout maiores devem movê-los para TSX.

## Verificação

- `npm run lint` e `npm run build` antes de abrir PR. O build gera todas as páginas estáticas; um erro de conteúdo aparece ali.
