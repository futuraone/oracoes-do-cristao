"use client";

import { useEffect, useRef, useState } from "react";
import { FontSizeControl } from "./font-size-control";
import { PrayerText } from "./prayer-text";
import { categories, prayers, type Category, type Prayer } from "./prayers";

/** Minúsculas e sem acentos, para "gloria" encontrar "Glória". */
const normalize = (value: string) =>
  value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const index = prayers.map((prayer) => ({
  prayer,
  text: normalize(
    [
      prayer.title,
      prayer.latinTitle,
      prayer.category,
      prayer.keywords,
      prayer.portuguese,
      prayer.latin,
    ].join(" "),
  ),
}));

const suggestions = ["Pai Nosso", "Maria", "proteção", "perdão", "refeições"];

export function PrayerLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | null>(null);
  const [selected, setSelected] = useState<Prayer | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const results = index
    .filter(
      ({ prayer, text }) =>
        (!category || prayer.category === category) &&
        terms.every((term) => text.includes(term)),
    )
    .map(({ prayer }) => prayer);

  // A tecla "/" leva o cursor para a pesquisa.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || document.querySelector("dialog[open]")) return;
      if (document.activeElement === inputRef.current) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-red-950 px-6 pt-20 pb-28 text-center text-white sm:pt-28">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--color-amber-400)_0%,transparent_60%)] opacity-25"
        />
        <svg
          aria-hidden
          viewBox="0 0 24 32"
          className="mx-auto h-12 w-9 fill-amber-300"
        >
          <path d="M10 0h4v8h8v4h-8v20h-4V12H2V8h8z" />
        </svg>
        <h1 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight font-bold text-balance sm:text-6xl">
          Orações do Cristão
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-pretty text-red-200">
          As principais orações em português, muitas delas também em latim. Um
          lugar sereno para rezar e aprender.
        </p>

        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            document.getElementById("oracoes")?.scrollIntoView();
          }}
          className="mx-auto mt-10 flex max-w-2xl items-center gap-3 rounded-full bg-white py-2 pr-2 pl-6 text-stone-900 shadow-2xl shadow-black/30 focus-within:ring-4 focus-within:ring-amber-300/60 dark:bg-stone-900 dark:text-stone-100"
        >
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="size-5 shrink-0 fill-none stroke-stone-400 stroke-2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Pesquisar oração"
            placeholder="Qual oração você procura?"
            className="min-w-0 grow bg-transparent py-2 text-lg outline-none placeholder:text-stone-400"
          />
          <button
            type="submit"
            className="shrink-0 cursor-pointer rounded-full bg-amber-400 px-5 py-2.5 font-semibold text-red-950 transition hover:bg-amber-300"
          >
            Buscar
          </button>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-red-200">
          <span>Sugestões:</span>
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                setQuery(suggestion);
                setCategory(null);
              }}
              className="cursor-pointer rounded-full border border-white/20 px-3 py-1 transition hover:bg-white/10 hover:text-white"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </section>

      <main
        id="oracoes"
        className="mx-auto w-full max-w-6xl grow scroll-mt-6 px-6 py-14"
      >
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

        <p aria-live="polite" className="mt-8 text-sm text-stone-500 dark:text-stone-400">
          {results.length === 1
            ? "1 oração encontrada"
            : `${results.length} orações encontradas`}
        </p>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((prayer) => (
            <li key={prayer.id}>
              <button
                type="button"
                onClick={() => setSelected(prayer)}
                className="group flex h-full w-full cursor-pointer flex-col items-start gap-1.5 rounded-2xl border border-stone-200 bg-white p-5 text-left shadow-sm transition hover:border-amber-400 hover:shadow-xl motion-safe:hover:-translate-y-1 dark:border-stone-800 dark:bg-stone-900"
              >
                <span className="text-xs font-semibold tracking-widest text-amber-700 uppercase dark:text-amber-400">
                  {prayer.category}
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
              </button>
            </li>
          ))}
        </ul>

        {results.length === 0 && (
          <div className="rounded-2xl border border-dashed border-stone-300 p-12 text-center dark:border-stone-700">
            <p className="font-serif text-2xl">Nenhuma oração encontrada</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory(null);
              }}
              className="mt-4 cursor-pointer font-semibold text-red-800 underline dark:text-red-300"
            >
              Limpar pesquisa
            </button>
          </div>
        )}
      </main>

      <FontSizeControl className="fixed right-4 bottom-4 z-10 shadow-lg" />

      {selected && (
        <PrayerDialog
          key={selected.id}
          prayer={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}

function PrayerDialog({
  prayer,
  onClose,
}: {
  prayer: Prayer;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [language, setLanguage] = useState<"portuguese" | "latin">("portuguese");
  const [copied, setCopied] = useState(false);
  const text = prayer[language] ?? prayer.portuguese;

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // Clique no fundo escurecido fecha a janela.
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      aria-labelledby="prayer-title"
      className="m-auto max-h-[85dvh] w-[min(40rem,calc(100%-2rem))] rounded-3xl bg-amber-50 text-stone-900 shadow-2xl backdrop:bg-red-950/70 backdrop:backdrop-blur-sm dark:bg-stone-900 dark:text-stone-100"
    >
      <div className="p-6 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <h2 id="prayer-title" className="font-serif text-2xl font-bold sm:text-3xl">
            {language === "latin" ? prayer.latinTitle : prayer.title}
          </h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Fechar"
            className="size-9 shrink-0 cursor-pointer rounded-full text-2xl leading-none hover:bg-black/5 dark:hover:bg-white/10"
          >
            ×
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {prayer.latin ? (
            <div className="flex rounded-full bg-stone-200/70 p-1 text-sm font-medium dark:bg-stone-800">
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
          <div className="flex items-center gap-4">
            <FontSizeControl />
            <button
              type="button"
              onClick={() =>
                navigator.clipboard?.writeText(text).then(
                  () => setCopied(true),
                  () => setCopied(false),
                )
              }
              className="cursor-pointer text-sm font-semibold text-red-800 hover:underline dark:text-red-300"
            >
              {copied ? "Copiado ✓" : "Copiar texto"}
            </button>
          </div>
        </div>

        <p
          lang={language === "latin" ? "la" : "pt-BR"}
          className="mt-8 font-serif text-lg leading-loose whitespace-pre-line sm:text-xl"
        >
          <PrayerText text={text} />
        </p>
      </div>
    </dialog>
  );
}
