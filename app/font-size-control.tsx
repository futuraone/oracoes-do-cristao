"use client";

import { useEffect, useSyncExternalStore } from "react";

/** Percentuais sobre o tamanho de letra configurado no navegador. */
const sizes = [87.5, 100, 112.5, 125, 150];
const defaultSize = 100;
const storageKey = "tamanho-da-letra";

const listeners = new Set<() => void>();
let current: number | null = null;

function getSize() {
  if (current === null) {
    current = defaultSize;
    try {
      const saved = Number(localStorage.getItem(storageKey));
      if (sizes.includes(saved)) current = saved;
    } catch {
      // Sem armazenamento (ex.: cookies bloqueados): usa o padrão.
    }
  }
  return current;
}

function setSize(size: number) {
  current = size;
  try {
    localStorage.setItem(storageKey, String(size));
  } catch {
    // A escolha vale só até a página ser fechada.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function FontSizeControl({ className = "" }: { className?: string }) {
  const size = useSyncExternalStore(subscribe, getSize, () => defaultSize);
  const position = sizes.indexOf(size);

  // O Tailwind usa rem, então mudar a raiz redimensiona o site inteiro.
  useEffect(() => {
    document.documentElement.style.fontSize = `${size}%`;
  }, [size]);

  const buttonClass =
    "size-8 cursor-pointer rounded-full font-serif font-bold transition hover:bg-white/15 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <div
      role="group"
      aria-label="Tamanho da letra"
      className={`flex h-10 items-center rounded-full bg-white/15 px-0.5 text-white ${className}`}
    >
      <button
        type="button"
        onClick={() => setSize(sizes[position - 1])}
        disabled={position === 0}
        aria-label="Diminuir a letra"
        title="Diminuir a letra"
        className={`${buttonClass} text-sm`}
      >
        A−
      </button>
      <button
        type="button"
        onClick={() => setSize(sizes[position + 1])}
        disabled={position === sizes.length - 1}
        aria-label="Aumentar a letra"
        title="Aumentar a letra"
        className={`${buttonClass} text-lg`}
      >
        A+
      </button>
    </div>
  );
}
