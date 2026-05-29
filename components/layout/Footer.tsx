import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-gold-400/18 bg-ink-950/80">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-cream-300/72 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>MiniatureAI turns emotional seeds into poetic miniature exhibitions.</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/about" className="hover:text-gold-100">
            About
          </Link>
          <Link href="/examples" className="hover:text-gold-100">
            Examples
          </Link>
          <Link href="/create" className="hover:text-gold-100">
            Create
          </Link>
        </div>
      </div>
    </footer>
  );
}
