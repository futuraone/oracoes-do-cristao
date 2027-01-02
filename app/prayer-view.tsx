"use client";

import { useState } from "react";
import { PrayerText, stripTags } from "./prayer-text";
import type { Prayer } from "./prayers";

export function PrayerView({ prayer }: { prayer: Prayer }) {
  const [language, setLanguage] = useState<"portuguese" | "latin">("portuguese");
  const [copied, setCopied] = useState(false);
  const text = prayer[language] ?? prayer.portuguese;

  return (
    <article>
      <p className="flex items-center gap-3 text-xs font-bold tracking-widest text-amber-700 uppercase dark:text-amber-400">
        <span aria-hidden className="h-px w-6 bg-current" />
        {prayer.categories.join(" · ")}
      </p>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-balance sm:text-4xl">
        {language === "latin" ? prayer.latinTitle : prayer.title}
      </h1>
      {prayer.comment && (
        <p className="mt-2 font-serif text-sm text-red-700 italic dark:text-red-400">
          {prayer.comment}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/30 pb-3">
        {prayer.latin ? (
          <div className="flex rounded-full bg-stone-200/70 p-1 text-sm font-semibold dark:bg-stone-800">
            {(["portuguese", "latin"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={language === option}
                onClick={() => {
                  setLanguage(option);
                  setCopied(false);
                }}
                className="cursor-pointer rounded-full px-4 py-1.5 aria-pressed:bg-white aria-pressed:shadow dark:aria-pressed:bg-stone-600"
              >
                {option === "latin" ? "Latim" : "Português"}
              </button>
            ))}
          </div>
        ) : (
          <span className="text-sm text-stone-500 dark:text-stone-400">
            Disponível em português
          </span>
        )}
        <button
          type="button"
          onClick={() =>
            navigator.clipboard?.writeText(stripTags(text)).then(
              () => setCopied(true),
              () => setCopied(false),
            )
          }
          className="cursor-pointer text-sm font-bold text-red-800 hover:underline dark:text-red-300"
        >
          {copied ? "Copiado ✓" : "Copiar texto"}
        </button>
      </div>

      {/* O selo fica sobre a borda, como a legenda de um fieldset. */}
      <div className="relative mt-8">
        <span className="absolute top-0 left-5 -translate-y-1/2 rounded-full border border-amber-500/40 bg-white px-3 py-0.5 text-xs font-bold tracking-widest text-red-800 uppercase sm:left-8 dark:bg-stone-900 dark:text-amber-300">
          Oração
        </span>
        <p
          lang={language === "latin" ? "la" : "pt-BR"}
          className="rounded-2xl border border-amber-500/30 bg-white px-5 pt-7 pb-6 font-serif text-lg font-medium leading-loose whitespace-pre-line shadow-lg shadow-amber-900/5 sm:px-8 sm:text-xl dark:bg-stone-900 dark:shadow-none"
        >
          <PrayerText text={text} />
        </p>
      </div>
    </article>
  );
}
