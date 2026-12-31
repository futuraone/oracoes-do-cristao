import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

// O título da página já é o h1, então os títulos do artigo descem um nível.
const components: Components = {
  h1: "h2",
  h2: "h3",
  h3: "h4",
  // Tabelas largas rolam para o lado no celular, sem alargar a página.
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
};

export function Article({ markdown }: { markdown: string }) {
  return (
    <section
      aria-label="Artigo explicativo"
      className="artigo mt-10 border-t border-amber-500/30 pt-8"
    >
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </Markdown>
    </section>
  );
}
