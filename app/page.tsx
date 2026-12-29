import { PrayerLibrary } from "./prayer-library";

export default function Home() {
  return (
    <>
      <PrayerLibrary />
      <footer className="border-t border-stone-200 px-6 pt-10 pb-24 text-center dark:border-stone-800">
        <p className="font-serif text-xl italic">“Orai sem cessar.”</p>
        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
          1 Tessalonicenses 5,17
        </p>
      </footer>
    </>
  );
}
