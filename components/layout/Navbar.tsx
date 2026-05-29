import Link from "next/link";
import { BookOpen, Feather, Sparkles } from "lucide-react";
import { buttonClassName } from "@/components/ui/Button";

const links = [
  { href: "/examples", label: "Gallery" },
  { href: "/about", label: "AI Process" },
  { href: "/create", label: "Create" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-gold-400/18 bg-ink-950/86 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="MiniatureAI home">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-gold-400/45 bg-gold-400/10 text-gold-200 transition group-hover:border-gold-200">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-xl font-semibold text-gold-100">MiniatureAI</span>
            <span className="hidden text-xs text-cream-300/70 sm:block">AI-painted story exhibitions</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={buttonClassName({ variant: "ghost", size: "sm" })}>
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/create" className={buttonClassName({ variant: "primary", size: "sm", className: "hidden sm:inline-flex" })}>
          <Feather className="h-4 w-4" aria-hidden="true" />
          Create Story
        </Link>

        <Link href="/create" className={buttonClassName({ variant: "outline", size: "icon", className: "sm:hidden" })} aria-label="Create story">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
