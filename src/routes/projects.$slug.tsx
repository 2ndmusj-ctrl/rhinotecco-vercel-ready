import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { ArrowLeft, MapPin, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.title} — Rhinotec Projects` },
          { name: "description", content: loaderData.project.summary },
          { property: "og:title", content: `${loaderData.project.title} — Rhinotec` },
          { property: "og:description", content: loaderData.project.summary },
          { property: "og:image", content: loaderData.project.image },
        ]
      : [],
  }),
  component: ProjectDetail,
  notFoundComponent: () => (
    <Layout>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">Project not found</h1>
        <Link to="/projects" className="mt-6 inline-flex items-center gap-2 text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>
      </div>
    </Layout>
  ),
  errorComponent: ({ reset }) => (
    <Layout>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-ink">Could not load this project</h1>
        <button onClick={reset} className="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Try again</button>
      </div>
    </Layout>
  ),
});

function ProjectDetail() {
  const { project } = Route.useLoaderData() as { project: (typeof projects)[number] };
  const waMsg = encodeURIComponent(`Hello Rhinotec, I'd like to discuss the "${project.title}" project.`);
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <Layout>
      <section className="relative overflow-hidden bg-ink text-white">
        <img src={project.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 md:py-20">
          <Link to="/projects" className="inline-flex items-center gap-2 text-[11px] font-medium text-white/70 hover:text-white">
            <ArrowLeft className="h-3 w-3" /> All projects
          </Link>
          <div className="mt-4 inline-flex rounded-full bg-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">{project.category}</div>
          <h1 className="mt-3 font-display text-3xl font-bold text-balance md:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-white/80">{project.summary}</p>
          <div className="mt-5 flex flex-wrap gap-4 text-[11px] text-white/70">
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-3 w-3 text-primary-light" /> {project.location}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="overflow-hidden rounded-xl border border-border shadow-card">
              <img src={project.image} alt={project.title} className="h-full w-full object-cover" loading="lazy" />
            </div>

            <h2 className="mt-10 font-display text-xl font-bold text-ink">Scope of work</h2>
            <ul className="mt-4 space-y-2.5">
              {project.scope.map((s) => (
                <li key={s} className="flex items-start gap-3 rounded-lg border border-border bg-card p-3.5 text-[12.5px] text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {s}
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">Highlights</div>
              <ul className="mt-3 space-y-2 text-[12px] text-ink">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> {h}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-gradient-orange p-5 text-white shadow-glow">
              <h3 className="font-display text-sm font-bold">Have a similar project?</h3>
              <p className="mt-1.5 text-[11px] text-white/90">Chat with our team on WhatsApp — instant response during business hours.</p>
              <a
                href={`https://wa.me/260966307627?text=${waMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-xs font-semibold text-primary-dark hover:bg-white/90"
              >
                <MessageCircle className="h-4 w-4" /> Message on WhatsApp
              </a>
              <a
                href="tel:+260966307627"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink/30 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur hover:bg-ink/50"
              >
                <Phone className="h-4 w-4" /> Call us
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="mb-6 font-display text-xl font-bold text-ink">More projects</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {others.map((p) => (
              <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-lg border border-border bg-card shadow-card transition hover:-translate-y-1 hover:shadow-glow">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="p-4">
                  <div className="text-[9px] font-semibold uppercase tracking-wider text-primary">{p.category}</div>
                  <h3 className="mt-1 font-display text-[13px] font-semibold text-ink group-hover:text-primary">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
