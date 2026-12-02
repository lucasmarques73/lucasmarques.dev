import hljs from "highlight.js";

/**
 * Plugin rehype: realça blocos <pre><code> com highlight.js durante o build.
 * Substitui o hljs.highlightAll() que rodava no navegador: o HTML já chega
 * colorido, sem JavaScript no cliente.
 *
 * Precisa rodar depois do rehype-raw e antes do rehype-stringify (que deve
 * ter allowDangerousHtml: true para emitir o nó "raw" criado aqui).
 */

type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
};

function textOf(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}

function classList(node: HastNode): string[] {
  const value = node.properties?.className;
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "string") return value.split(/\s+/).filter(Boolean);
  return [];
}

function languageOf(classes: string[]): string | undefined {
  const match = classes.find(
    (name) => name.startsWith("language-") || name.startsWith("lang-")
  );
  return match?.replace(/^(language|lang)-/, "");
}

function highlightBlock(code: HastNode) {
  const classes = classList(code);
  const language = languageOf(classes);

  if (language === "nohighlight" || language === "no-highlight") return;

  const source = textOf(code);
  const result =
    language && hljs.getLanguage(language)
      ? hljs.highlight(source, { language, ignoreIllegals: true })
      : hljs.highlightAuto(source);

  const next = new Set(classes);
  next.add("hljs");
  if (result.language) next.add(`language-${result.language}`);

  code.properties = { ...code.properties, className: Array.from(next) };
  code.children = [{ type: "raw", value: result.value }];
}

function walk(node: HastNode) {
  if (node.type === "element" && node.tagName === "pre") {
    const code = (node.children ?? []).find(
      (child) => child.type === "element" && child.tagName === "code"
    );
    if (code) highlightBlock(code);
    return;
  }
  (node.children ?? []).forEach(walk);
}

export default function rehypeHighlightCode() {
  // "any" evita conflito de tipos com o hast do unified; o formato real é HastNode.
  return function transformer(tree: any) {
    walk(tree as HastNode);
  };
}
