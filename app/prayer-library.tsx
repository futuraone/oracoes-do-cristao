"use client";

import Link from "next/link";
import { useState } from "react";
import { PrayerText } from "./prayer-text";
import { categories, prayers, type Category } from "./prayers";

export function PrayerLibrary() {
  const [category, setCategory] = useState<Category | null>(null);
  const results = prayers.filter(
    (prayer) => !category || prayer.categories.includes(category),
  );

  return (
    <>
      <h1 className="sr-only">Orações do Cristão</h1>
      <main className="mx-auto w-full max-w-6xl grow px-6 py-8">
        <Link
          href="/a-oracao"
          className="group mb-8 flex flex-col gap-4 rounded-2xl border border-amber-400/60 bg-red-950 p-6 text-white shadow-lg transition hover:border-amber-300 hover:shadow-xl sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <span className="flex flex-col gap-1.5">
            <span className="text-xs font-bold tracking-widest text-amber-300 uppercase">
              Artigo em destaque
            </span>
            <span className="font-serif text-3xl font-semibold">A Oração</span>
            <span className="text-red-100">
              O encontro do homem com Deus e o fundamento da vida cristã
            </span>
          </span>
          <span className="shrink-0 self-start rounded-full bg-amber-400 px-5 py-2.5 font-bold text-red-950 transition group-hover:bg-amber-300 sm:self-center">
            Ler o artigo →
          </span>
        </Link>

        <div className="flex flex-wrap justify-center gap-2">
          {[null, ...categories].map((item) => (
            <button
              key={item ?? "todas"}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className="cursor-pointer rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium transition hover:border-amber-500 aria-pressed:border-red-950 aria-pressed:bg-red-950 aria-pressed:text-white dark:border-stone-700 dark:bg-stone-900 dark:aria-pressed:border-amber-400 dark:aria-pressed:bg-amber-400 dark:aria-pressed:text-red-950"
            >
              {item ?? "Todas"}
            </button>
          ))}
        </div>

        <p aria-live="polite" className="mt-5 text-sm text-stone-500 dark:text-stone-400">
          {results.length === 1
            ? "1 oração encontrada"
            : `${results.length} orações encontradas`}
        </p>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((prayer) => (
            <li key={prayer.id}>
              <Link
                href={`/${prayer.id}`}
                className="group flex h-full w-full flex-col items-start gap-1.5 rounded-2xl border border-stone-200 bg-white p-5 text-left shadow-sm transition hover:border-amber-400 hover:shadow-xl motion-safe:hover:-translate-y-1 dark:border-stone-800 dark:bg-stone-900"
              >
                <span className="text-xs font-semibold tracking-widest text-amber-700 uppercase dark:text-amber-400">
                  {prayer.categories.join(" · ")}
                </span>
                <span className="font-serif text-lg font-bold">
                  {prayer.title}
                </span>
                {prayer.latinTitle && (
                  <span className="font-serif text-sm text-stone-500 italic dark:text-stone-400">
                    {prayer.latinTitle}
                  </span>
                )}
                <span className="line-clamp-2 text-sm text-stone-600 dark:text-stone-300">
                  <PrayerText text={prayer.portuguese} />
                </span>
                <span className="mt-auto pt-1 text-sm font-semibold text-red-800 dark:text-red-300">
                  Rezar{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
