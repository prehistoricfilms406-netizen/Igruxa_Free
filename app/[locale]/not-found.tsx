import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold text-accent">404</h1>
      <p className="mt-4 text-lg text-muted">Сторінку не знайдено</p>
      <Link href="/uk" className="mt-6 text-accent hover:underline">
        На головну
      </Link>
    </div>
  );
}
