import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Article } from "../article";
import { getArticle } from "../articles";
import { PrayerView } from "../prayer-view";
import { prayers } from "../prayers";

export function generateStaticParams() {
  return prayers.map(({ id }) => ({ id }));
}

async function findPrayer(params: PageProps<"/[id]">["params"]) {
  const { id } = await params;
  return prayers.find((prayer) => prayer.id === id);
}

export async function generateMetadata({
  params,
}: PageProps<"/[id]">): Promise<Metadata> {
  const prayer = await findPrayer(params);
  return { title: prayer?.title };
}

export default async function PrayerPage({
  params,
}: PageProps<"/[id]">) {
  const prayer = await findPrayer(params);
  if (!prayer) notFound();
  const article = await getArticle(prayer.id);

  return (
    <main className="mx-auto grid w-full max-w-6xl grow content-start gap-10 px-6 py-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      {/* min-w-0 impede que uma tabela larga estique a coluna. */}
      <div className="min-w-0">
        <Link
          href="/"
          className="mb-4 inline-block text-sm font-bold text-red-800 hover:underline dark:text-red-300"
        >
          ← Todas as orações
        </Link>
        <PrayerView key={prayer.id} prayer={prayer} />
        {article && <Article markdown={article} />}
      </div>

      <aside className="flex flex-col gap-4 self-start">
        {prayer.categories.map((category) => (
          <nav
            key={category}
            aria-label={category}
            className="rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900"
          >
            <h2 className="mx-3 border-b-2 border-amber-400 pb-2 text-sm font-extrabold tracking-widest text-red-800 uppercase dark:text-amber-300">
              {category}
            </h2>
            <ul className="mt-2">
              {prayers
                .filter((other) => other.categories.includes(category))
                .sort((a, b) => a.title.localeCompare(b.title, "pt-BR"))
                .map(({ id, title }) => (
                  <li key={id}>
                    <Link
                      href={`/${id}`}
                      aria-current={id === prayer.id ? "page" : undefined}
                      className="block rounded-lg px-3 py-1.5 text-sm hover:bg-stone-100 aria-[current=page]:bg-red-950 aria-[current=page]:font-bold aria-[current=page]:text-white dark:hover:bg-stone-800"
                    >
                      {title}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        ))}
      </aside>
    </main>
  );
}
