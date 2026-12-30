"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FontSizeControl } from "./font-size-control";
import { categories, prayers, type Category } from "./prayers";
import { SearchBox } from "./search-box";

/** Setinha que gira quando o menu da categoria está aberto. */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className={`size-4 shrink-0 fill-none stroke-current stroke-2 transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 7.5 5 5 5-5" />
    </svg>
  );
}

export function SiteHeader() {
  /** Menu hambúrguer, usado só no celular. */
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<Category | null>(null);
  /** Posição horizontal do menu: alinhado à categoria aberta. */
  const [menuLeft, setMenuLeft] = useState(0);
  const close = () => {
    setOpenCategory(null);
    setMobileOpen(false);
  };
  const open = (category: Category, button: HTMLElement) => {
    setMenuLeft(button.getBoundingClientRect().left);
    setOpenCategory(category);
  };

  // O menu aberto fecha com um clique fora dele ou com a tecla Esc.
  useEffect(() => {
    if (!openCategory && !mobileOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target as Element).closest("[data-menu]")) close();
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
  }, [openCategory, mobileOpen]);

  const prayersOf = (category: Category) =>
    prayers
      .filter((prayer) => prayer.categories.includes(category))
      .sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));

  return (
    <header className="sticky top-0 z-10 border-b border-amber-400/25 bg-red-950 text-white">
      {/* Mesmo fundo da faixa de abertura da home. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--color-amber-400)_0%,transparent_70%)] opacity-25"
      />
      {/* No celular: nome e menu em cima, pesquisa e letra embaixo. */}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 sm:px-6 md:justify-between md:py-2">
        <Link href="/" onClick={close} className="flex items-center gap-3 md:gap-2.5">
          <svg
            aria-hidden
            viewBox="0 0 24 32"
            className="h-8 w-6 shrink-0 fill-amber-300 md:h-6 md:w-4"
          >
            <path d="M10 0h4v8h8v4h-8v20h-4V12H2V8h8z" />
          </svg>
          <span className="font-serif text-[length:min(1.25rem,5.4vw)] font-semibold md:text-xl">
            Orações do <em className="font-normal text-amber-300">Cristão</em>
          </span>
        </Link>
        <button
          type="button"
          data-menu
          aria-expanded={mobileOpen}
          aria-controls="menu-celular"
          aria-label={mobileOpen ? "Fechar o menu" : "Abrir o menu"}
          onClick={() => {
            setOpenCategory(null);
            setMobileOpen(!mobileOpen);
          }}
          className="flex size-11 cursor-pointer items-center justify-center ml-auto rounded-lg hover:bg-white/10 aria-expanded:bg-white/10 md:hidden"
        >
          <span aria-hidden className="relative block h-4 w-6">
            {[
              mobileOpen ? "top-[7px] rotate-45" : "top-0",
              mobileOpen ? "top-[7px] scale-x-0 opacity-0" : "top-[7px]",
              mobileOpen ? "top-[7px] -rotate-45" : "top-[14px]",
            ].map((state, line) => (
              <span
                key={line}
                className={`absolute left-0 h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out motion-reduce:transition-none ${state}`}
              />
            ))}
          </span>
        </button>
        {/* Força a quebra de linha no celular. */}
        <div aria-hidden className="basis-full md:hidden" />
        <SearchBox className="min-w-0 grow basis-0 md:max-w-md" />
        <FontSizeControl className="shrink-0" />
      </div>

      <nav
        id="menu-celular"
        data-menu
        aria-label="Categorias"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) close();
        }}
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain border-t-2 border-amber-400 bg-red-950 text-white shadow-2xl transition-all duration-300 ease-out motion-reduce:transition-none md:hidden ${mobileOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"}`}
      >
        <ul className="divide-y divide-white/10">
          {categories.map((category) => {
            const expanded = openCategory === category;

            return (
              <li key={category}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenCategory(expanded ? null : category)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left text-lg font-semibold transition-colors aria-expanded:text-amber-300"
                >
                  {category}
                  <Chevron open={expanded} />
                </button>
                {/* A linha da grade vai de 0 a 1fr para animar a altura. */}
                <div
                  className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${expanded ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
                >
                  <ul className="divide-y divide-amber-900/15 overflow-hidden bg-amber-50 text-stone-900 dark:divide-white/10 dark:bg-stone-800 dark:text-stone-100">
                    {prayersOf(category).map((prayer) => (
                      <li key={prayer.id}>
                        <Link
                          href={`/${prayer.id}`}
                          className="block px-7 py-3 hover:bg-amber-100 dark:hover:bg-stone-700"
                        >
                          {prayer.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      <nav
        data-menu
        aria-label="Categorias"
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") close();
        }}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) close();
        }}
        className="hidden border-t border-white/10 md:block"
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
                <Chevron open={openCategory === category} />
              </button>
            </li>
          ))}
        </ul>

        {openCategory && !mobileOpen && (
          <div
            // A chave repete a animação ao passar para outra categoria.
            key={openCategory}
            // Não deixa o menu passar da borda direita da tela.
            style={{ left: `max(0px, min(${menuLeft}px, 100% - 18rem))` }}
            className="absolute top-full motion-safe:animate-menu max-h-[calc(100dvh-100%)] w-72 max-w-full overflow-y-auto rounded-b-xl border border-t-2 border-stone-200 border-t-amber-400 bg-white text-stone-900 shadow-2xl dark:border-stone-700 dark:border-t-amber-400 dark:bg-stone-900 dark:text-stone-100"
          >
            <ul className="flex flex-col divide-y divide-stone-200 px-2 py-1 dark:divide-stone-700">
              {prayersOf(openCategory).map((prayer) => (
                  <li key={prayer.id}>
                    <Link
                      href={`/${prayer.id}`}
                      className="block px-3 py-2.5 text-sm transition-colors hover:bg-amber-50 hover:text-red-800 dark:hover:bg-stone-800 dark:hover:text-amber-300"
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
