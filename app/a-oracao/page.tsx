import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Article, slugify } from "../article";
import { getArticle } from "../articles";
import { TableOfContents } from "./table-of-contents";

const subtitle =
  "O encontro do homem com Deus e o fundamento da vida cristã";

export const metadata: Metadata = {
  title: "A Oração",
  description: subtitle,
};

export default async function PrayerArticlePage() {
  const markdown = await getArticle("a-oracao");
  if (!markdown) notFound();

  // O sumário é montado com os títulos "# ..." do artigo.
  const sections = [...markdown.matchAll(/^# (.+)$/gm)].map(([, heading]) => {
    const title = heading.replaceAll("**", "");
    return { id: slugify(title), title: title.replace("PARTE ", "") };
  });

  return (
    <main className="mx-auto grid w-full max-w-6xl grow content-start gap-8 px-6 py-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="min-w-0 lg:col-start-1 lg:row-start-1">
        <Link
          href="/"
          className="mb-4 inline-block text-sm font-bold text-red-800 hover:underline dark:text-red-300"
        >
          ← Todas as orações
        </Link>
        <h1 className="font-serif text-4xl font-semibold text-red-800 sm:text-5xl dark:text-amber-300">
          A Oração
        </h1>
        <p className="mt-2 font-serif text-xl text-balance">{subtitle}</p>
        <p className="mt-3 border-b border-amber-500/30 pb-5 text-sm text-stone-600 italic dark:text-stone-400">
          Um estudo bíblico, teológico e espiritual à luz do Catecismo da Igreja
          Católica, da Tradição, do Magistério e dos ensinamentos dos santos.
        </p>
      </div>

      <TableOfContents sections={sections} />

      <div className="min-w-0 lg:col-start-1 lg:row-start-2">
        <Article markdown={markdown} className="" />
      </div>
    </main>
  );
}
