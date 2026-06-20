import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { ArrowRight, MapPin } from "lucide-react";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Rhinotec Construction" },
      { name: "description", content: "Construction, civil works, steel fabrication, equipment mobilisation, mechanical and labour-hire projects across Zambia." },
      { property: "og:title", content: "Our Projects — Rhinotec Construction" },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <Layout>
      <PageHero
        eyebrow="Portfolio"
        title="Every structure tells a story."
        sub="Since October 2022, we've executed construction, civil, supply and labour-hire work across the Copperbelt and beyond. Tap any project to see scope, highlights and to chat with us about similar work."
      />

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-card transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <span className="absolute left-3 top-3 rounded bg-primary px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-primary-foreground">{p.category}</span>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] text-white/85">
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {p.location}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-[15px] font-bold text-ink group-hover:text-primary">{p.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-[11.5px] text-ink-soft">{p.summary}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                  See details <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-border bg-secondary p-6 text-center md:p-10">
          <p className="text-[13px] text-ink-soft">Need specific references for your sector or scope?</p>
          <Link to="/contact" className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark">
            Contact us to discuss your project <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
