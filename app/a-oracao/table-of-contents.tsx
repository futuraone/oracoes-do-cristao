"use client";

import { useEffect, useRef, useState } from "react";

type Section = { id: string; title: string };

/** Sumário do artigo, com a parte que está sendo lida em negrito. */
export function TableOfContents({ sections }: { sections: Section[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  // No computador o sumário fica ao lado do texto, então já começa aberto.
  useEffect(() => {
    if (ref.current && matchMedia("(min-width: 64rem)").matches) {
      ref.current.open = true;
    }
  }, []);

  useEffect(() => {
    const update = () => {
      // A parte atual é a última cujo título já passou da barra do topo.
      const limit = (document.querySelector("header")?.offsetHeight ?? 0) + 80;
      let current: string | null = null;
      for (const { id } of sections) {
        const heading = document.getElementById(id);
        if (heading && heading.getBoundingClientRect().top <= limit) {
          current = id;
        }
      }
      // No fim da página, a última parte pode não alcançar o topo.
      const { scrollHeight } = document.documentElement;
      if (window.innerHeight + window.scrollY >= scrollHeight - 2) {
        current = sections.at(-1)?.id ?? current;
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  // Rola só a caixa do sumário para o item em negrito continuar visível.
  useEffect(() => {
    const box = ref.current;
    const link = box?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!box || !link) return;
    const outer = box.getBoundingClientRect();
    const inner = link.getBoundingClientRect();
    if (inner.bottom > outer.bottom) box.scrollTop += inner.bottom - outer.bottom;
    if (inner.top < outer.top) box.scrollTop -= outer.top - inner.top;
  }, [activeId]);

  return (
    // No celular fica antes do texto; no computador, ao lado.
    <details
      ref={ref}
      className="self-start rounded-2xl border border-stone-200 bg-white p-4 lg:sticky lg:top-32 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto dark:border-stone-800 dark:bg-stone-900"
    >
      <summary className="cursor-pointer px-3 text-sm font-extrabold tracking-widest text-red-800 uppercase dark:text-amber-300">
        Neste artigo
      </summary>
      <ul className="mt-3 border-t-2 border-amber-400 pt-2">
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === activeId ? "location" : undefined}
              className="block rounded-lg px-3 py-1.5 text-sm hover:bg-stone-100 aria-[current=location]:font-extrabold aria-[current=location]:text-red-800 dark:hover:bg-stone-800 dark:aria-[current=location]:text-amber-300"
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
