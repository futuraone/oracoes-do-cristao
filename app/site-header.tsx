"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FontSizeControl } from "./font-size-control";
import { categories, prayers, type Category } from "./prayers";
import { SearchBox } from "./search-box";

export function SiteHeader() {
  const [openCategory, setOpenCategory] = useState<Category | null>(null);
  /** Posição horizontal do menu: alinhado à categoria aberta. */
  const [menuLeft, setMenuLeft] = useState(0);
  const navRef = useRef<HTMLElement>(null);
  const close = () => setOpenCategory(null);
  const open = (category: Category, button: HTMLElement) => {
    setMenuLeft(button.getBoundingClientRect().left);
    setOpenCategory(category);
  };

  // O menu aberto fecha com um clique fora dele ou com a tecla Esc.
  useEffect(() => {
    if (!openCategory) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openCategory]);

  return (
    <header className="sticky top-0 z-10 border-b border-amber-400/25 bg-red-950 text-white">
      {/* Mesmo fundo da faixa de abertura da home. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--color-amber-400)_0%,transparent_70%)] opacity-25"
      />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6">
        <Link href="/" onClick={close} className="flex items-center gap-2.5">
          <svg
            aria-hidden
            viewBox="0 0 24 32"
            className="h-6 w-4 shrink-0 fill-amber-300"
          >
            <path d="M10 0h4v8h8v4h-8v20h-4V12H2V8h8z" />
          </svg>
          <span className="font-serif text-base font-semibold sm:text-xl">
            Orações do <em className="font-normal text-amber-300">Cristão</em>
          </span>
        </Link>
        {/* No celular a pesquisa ocupa uma linha só para ela. */}
        <SearchBox className="order-last w-full md:order-none md:w-auto md:max-w-md md:grow" />
        <FontSizeControl className="shrink-0" />
      </div>

      <nav
        ref={navRef}
        aria-label="Categorias"
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") close();
        }}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) close();
        }}
        className="border-t border-white/10"
      >
        <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-2 py-1 sm:px-4">
          {categories.map((category) => (
            <li key={category} className="shrink-0">
              <button
                type="button"
                aria-expanded={openCategory === category}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    open(category, event.currentTarget);
                  }
                }}
                // No toque e no teclado, o clique abre e fecha.
                onClick={(event) => {
                  const { pointerType } = event.nativeEvent as PointerEvent;
                  if (pointerType !== "mouse" && openCategory === category) {
                    close();
                  } else {
                    open(category, event.currentTarget);
                  }
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-red-100 hover:bg-white/10 aria-expanded:bg-white/10 aria-expanded:text-amber-300"
              >
                {category}
                <span aria-hidden className="text-xs">
                  ▾
                </span>
              </button>
            </li>
          ))}
        </ul>

        {openCategory && (
          <div
            // Não deixa o menu passar da borda direita da tela.
            style={{ left: `max(0px, min(${menuLeft}px, 100% - 18rem))` }}
            className="absolute top-full max-h-[60dvh] w-72 max-w-full overflow-y-auto rounded-b-xl border border-t-2 border-stone-200 border-t-amber-400 bg-white text-stone-900 shadow-2xl dark:border-stone-700 dark:border-t-amber-400 dark:bg-stone-900 dark:text-stone-100"
          >
            <ul className="flex flex-col p-2">
              {prayers
                .filter((prayer) => prayer.categories.includes(openCategory))
                .sort((a, b) => a.title.localeCompare(b.title, "pt-BR"))
                .map((prayer) => (
                  <li key={prayer.id}>
                    <Link
                      href={`/${prayer.id}`}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-stone-100 dark:hover:bg-stone-800"
                    >
                      {prayer.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
