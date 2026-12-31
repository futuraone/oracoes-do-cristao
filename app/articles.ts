import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Artigo explicativo de uma oração: o arquivo app/artigos/<id>.md, em Markdown.
 * Devolve null quando a oração ainda não tem artigo.
 */
export async function getArticle(id: string) {
  "use cache";
  try {
    return await readFile(
      path.join(process.cwd(), "app", "artigos", `${id}.md`),
      "utf8",
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}
