import { strings } from "@/lib/i18n";

export default function FinnishHomePage() {
  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <h1 className="font-display text-3xl font-semibold">{strings.fi.placeholder}</h1>
    </main>
  );
}
