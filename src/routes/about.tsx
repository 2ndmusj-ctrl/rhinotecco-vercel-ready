import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { Target, Eye, ShieldCheck, Lightbulb, Award, Handshake, Heart, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Rhinotec Construction Limited" },
      { name: "description", content: "Privately registered Zambian construction company incorporated October 2022. Wholly Zambian-citizen owned." },
      { property: "og:title", content: "About Rhinotec Construction" },
      { property: "og:description", content: "Small enough to listen. Big enough to deliver." },
    ],
  }),
  component: About,
});

const values = [
  { icon: Award, t: "Integrity", d: "Honest and transparent in every aspect of our business." },
  { icon: Lightbulb, t: "Innovation", d: "Better methods, better materials, better management." },
  { icon: Sparkles, t: "Excellence", d: "Every project is an opportunity to demonstrate quality." },
  { icon: ShieldCheck, t: "Safety", d: "Zero and Beyond — non-negotiable for every worker." },
  { icon: Heart, t: "Zambian Pride", d: "We employ, build, and reinvest in Zambia." },
  { icon: Handshake, t: "Partnership", d: "Long-term client relationships, not transactions." },
];

const team = [
  ["Civil Engineering Director", "Oversees all civil engineering activities to the highest technical standards."],
  ["Technical Director", "Overall technical leadership across projects and engineering quality."],
  ["Administrative Manager", "Smooth internal processes, documentation, and resource coordination."],
  ["Site Engineers", "Supervise construction, manage teams, resolve technical issues live."],
  ["Safety & Environmental Officers", "Daily briefings, risk assessments, compliance checks."],
  ["Foremen", "Day-to-day site activities and worker coordination."],
  ["Sales Representatives", "Accurate quotations and strong ongoing client relationships."],
  ["Electricians", "All electrical installations, connections, and maintenance."],
  ["Mechanics", "Equipment and machinery maintenance — always project-ready."],
];

function About() {
  return (
    <Layout>
      <PageHero
        eyebrow="About us"
        title="A Zambian company built on integrity, innovation, and excellence."
        sub="Privately registered Zambian construction company incorporated 19 October 2022. Headquartered in Ndola, Copperbelt Province. Wholly Zambian-citizen owned."
      />

      {/* WHO WE ARE */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">Who we are</div>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink md:text-3xl text-balance">"Small enough to listen. Big enough to deliver."</h2>
          </div>
          <div className="space-y-3 text-[13px] leading-relaxed text-ink-soft">
            <p>Rhinotec Construction Limited is a privately registered Zambian company incorporated under the Companies Act, 2017 (Act No. 10 of 2017). Companies Registration Number 120220040767.</p>
            <p>We are wholly owned by Zambian nationals <strong className="text-ink">William Kaunda</strong> and <strong className="text-ink">Racheal Mugala</strong> — a genuine commitment to Zambian development, local employment, and the growth of homegrown expertise.</p>
          </div>
        </div>
      </section>

      {/* MISSION VISION */}
      <section className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-16 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-7 shadow-card">
            <Target className="h-8 w-8 text-primary" />
            <h3 className="mt-4 font-display text-lg font-bold text-ink">Mission</h3>
            <p className="mt-2 text-[12px] leading-relaxed text-ink-soft">
              To be the main provider of construction, building, procurement, supplies and architectural services in Zambia by consistently improving quality and adding value through innovation, foresight, integrity, and aggressive performance — serving with character and purpose that brings prosperity to our consumers and to Zambia.
            </p>
          </div>
          <div className="rounded-xl bg-gradient-orange p-7 text-white shadow-glow">
            <Eye className="h-8 w-8" />
            <h3 className="mt-4 font-display text-lg font-bold">Vision</h3>
            <p className="mt-2 text-[12px] leading-relaxed text-white/90">
              To be Zambia's preferred business partner in construction, supply, and service delivery.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8">
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">Our values</div>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink md:text-3xl">What we stand for.</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.t} className="rounded-lg border border-border bg-card p-5 shadow-card transition hover:border-primary/40">
              <v.icon className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-display text-sm font-semibold text-ink">{v.t}</h3>
              <p className="mt-1 text-[11px] text-ink-soft">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="mb-8">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">Our team</div>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink md:text-3xl">Skilled. Trained. Accountable.</h2>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            {team.map(([role, desc]) => (
              <div key={role} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <div>
                  <div className="font-display text-[13px] font-semibold text-ink">{role}</div>
                  <div className="text-[11px] text-ink-soft">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEGAL */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-6">
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">Legal & registration</div>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink md:text-3xl">The paperwork — in order.</h2>
        </div>
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
          <dl className="divide-y divide-border text-[12px]">
            {[
              ["Company Name", "Rhinotec Construction Limited"],
              ["Registration Type", "Private Company Limited by Shares"],
              ["Companies Registration No.", "120220040767"],
              ["Date of Incorporation", "19 October 2022"],
              ["Registered Under", "Companies Act, 2017 (Act No. 10 of 2017)"],
              ["TPIN", "2000087093"],
              ["Nominal Share Capital", "K15,000.00 — 15,000 Ordinary Shares at K1.00 each"],
              ["Shareholders", "William Kaunda · Racheal Mugala"],
              ["Registered Office", "35714 Monkey Fountain Hillcrest Extension, Ndola"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-1 gap-1 px-5 py-3 md:grid-cols-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">{k}</dt>
                <dd className="md:col-span-2 text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </Layout>
  );
}
