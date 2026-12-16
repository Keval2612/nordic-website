import { strings } from "@/lib/i18n";

export default function FinnishHomePage() {
  return (
    <main className="flex flex-1 items-center justify-center px-gutter py-64">
      <h1>{strings.fi.placeholder}</h1>
    </main>
  );
}
