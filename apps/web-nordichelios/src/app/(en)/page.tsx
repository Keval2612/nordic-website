import { strings } from "@/lib/i18n";

export default function HomePage() {
  return (
    <main className="flex flex-1 items-center justify-center px-gutter py-64">
      <h1>{strings.en.placeholder}</h1>
    </main>
  );
}
