import Link from "next/link";
import { CartBadge } from "@/components/cart-badge";

const categories = [
  { label: "Lighting", slug: "lighting" },
  { label: "Modifiers", slug: "modifiers" },
  { label: "Grip & Support", slug: "grip-support" },
  { label: "Audio", slug: "audio" },
];

function MenuIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Mobile: hamburger (left) */}
          <button
            type="button"
            aria-label="Open menu"
            className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
          >
            <MenuIcon />
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-1 text-xl font-bold tracking-tight text-foreground shrink-0"
          >
            Visual<span className="text-accent">Tech</span>
            <span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-accent inline-block mb-0.5" />
          </Link>

          {/* Center: category links (desktop only) */}
          <nav className="hidden md:flex items-center gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </nav>

          {/* Right: cart icon */}
          <CartBadge />
        </div>
      </div>
    </header>
  );
}
