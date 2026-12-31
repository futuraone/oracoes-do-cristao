"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { stripTags } from "./prayer-text";
import { prayers } from "./prayers";

/** Minúsculas e sem acentos, para "gloria" encontrar "Glória". */
const normalize = (value: string) =>
  value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const index = prayers.map((prayer) => ({
  prayer,
  title: normalize(`${prayer.title} ${prayer.latinTitle ?? ""}`),
  text: normalize(
    [
      prayer.title,
      prayer.latinTitle,
      ...prayer.categories,
      prayer.keywords,
      stripTags(prayer.portuguese),
      stripTags(prayer.latin ?? ""),
    ].join(" "),
  ),
}));

function search(query: string) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  const inTitle = (title: string) => terms.every((term) => title.includes(term));

  return (
    index
      .filter(({ text }) => terms.every((term) => text.includes(term)))
      // Quem tem as palavras no título vem primeiro.
      .sort((a, b) => Number(inTitle(b.title)) - Number(inTitle(a.title)))
      .map(({ prayer }) => prayer)
  );
}

export function SearchBox({ className = "" }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const results = search(query);
  const showResults = open && query.trim() !== "";

  const reset = () => {
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
  };

  // A tecla "/" leva o cursor para a pesquisa.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || document.activeElement === inputRef.current) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        if (!results[0]) return;
        router.push(`/${results[0].id}`);
        reset();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      className={`relative ${className}`}
    >
      <div className="flex h-10 items-center gap-2 rounded-full bg-white px-4 text-stone-900 focus-within:ring-4 focus-within:ring-amber-300/60 dark:bg-stone-900 dark:text-stone-100">
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-4 shrink-0 fill-none stroke-stone-400 stroke-2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" strokeLinecap="round" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          aria-label="Pesquisar oração"
          placeholder="Pesquisa..."
          className="min-w-0 grow bg-transparent py-2 outline-none placeholder:text-stone-400"
        />
      </div>

      {showResults && (
        <div
          // Impede que o campo perca o foco antes do clique no resultado.
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-x-0 top-full z-20 mt-2 max-h-[60dvh] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-2 text-stone-900 shadow-2xl dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
        >
          <p aria-live="polite" className="px-3 py-1 text-xs text-stone-500 dark:text-stone-400">
            {results.length === 0
              ? "Nenhuma oração encontrada"
              : results.length === 1
                ? "1 oração encontrada"
                : `${results.length} orações encontradas`}
          </p>
          <ul>
            {results.map((prayer) => (
              <li key={prayer.id}>
                <Link
                  href={`/${prayer.id}`}
                  onClick={reset}
                  className="block rounded-lg px-3 py-2 hover:bg-stone-100 dark:hover:bg-stone-800"
                >
                  <span className="block text-sm font-bold">{prayer.title}</span>
                  <span className="block text-xs text-stone-500 dark:text-stone-400">
                    {prayer.categories.join(" · ")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  );
}
