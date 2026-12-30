import type { Metadata } from "next";
import { PrayerLibrary } from "./prayer-library";

export const metadata: Metadata = {
  title: "Orações do Cristão - Uma oração para cada momento de sua caminhada.",
};

export default function Home() {
  return <PrayerLibrary />;
}
