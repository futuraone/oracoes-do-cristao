import type { ReactNode } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

/** "PARTE I — A NATUREZA" vira "parte-i-a-natureza", usado nas âncoras. */
export const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const textOf = (node: ReactNode): string => {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    return textOf((node.props as { children?: ReactNode }).children);
  }
  return "";
};

// O título da página já é o h1, então os títulos do artigo descem um nível.
const components: Components = {
  h1: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  h2: "h3",
  h3: "h4",
  // Tabelas largas rolam para o lado no celular, sem alargar a página.
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
};

export function Article({
  markdown,
  className = "mt-10 border-t border-amber-500/30 pt-8",
}: {
  markdown: string;
  className?: string;
}) {
  return (
    <section aria-label="Artigo explicativo" className={`artigo ${className}`}>
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </Markdown>
    </section>
  );
}
