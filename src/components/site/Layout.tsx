import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

export function PageHero({ eyebrow, title, sub, image }: { eyebrow?: string; title: string; sub?: string; image?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-secondary">
      {image && (
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 md:py-20">
        {eyebrow && (
          <div className="a-fade mb-3 inline-flex items-center gap-2 bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-primary-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-white" /> {eyebrow}
          </div>
        )}
        <h1 className="a-rise font-display text-4xl tracking-tight text-ink text-balance md:text-6xl">{title}</h1>
        {sub && <p className="a-rise d-1 mt-3 max-w-2xl text-[13px] leading-relaxed text-ink-soft md:text-sm">{sub}</p>}
      </div>
    </section>
  );
}
