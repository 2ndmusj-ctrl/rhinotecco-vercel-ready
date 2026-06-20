import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/rhinotec-logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/compliance", label: "Compliance" },
  { to: "/safety", label: "Safety" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src={logo} alt="Rhinotec" width={32} height={32} className="h-8 w-8" />
          <div className="leading-none">
            <div className="font-display text-[17px] tracking-wide text-ink">RHINOTEC</div>
            <div className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.28em] text-primary">Construction</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-md px-3 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-ink-soft transition-colors hover:bg-accent hover:text-primary-dark"
              activeProps={{ className: "text-primary bg-accent" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+260966307627"
            className="hover-lift hidden items-center gap-1.5 rounded-md bg-primary px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-glow sm:inline-flex"
          >
            <Phone className="h-3 w-3" /> Call
          </a>
          <button
            aria-label="Menu"
            className="rounded-md p-2 text-ink md:hidden"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="a-fade border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-2 py-2">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-[13px] font-semibold uppercase tracking-wider text-ink-soft hover:bg-accent"
                activeProps={{ className: "text-primary bg-accent" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
