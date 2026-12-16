import { strings } from "@/lib/i18n";

export default function HomePage() {
  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <h1 className="font-display text-3xl font-semibold">{strings.en.placeholder}</h1>
    </main>
  );
}
