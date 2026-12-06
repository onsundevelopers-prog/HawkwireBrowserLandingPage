import { Logo } from "./logo";

const links = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-mist px-5 py-10 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo className="text-ink/80" />
          <p className="mt-2 text-[12px] text-ink/55">
            A browser built around search that shows its sources.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] text-ink/50">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-[11px] text-ink/45">© 2026 HawkWire</p>
      </div>
    </footer>
  );
}
