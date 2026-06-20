import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { ShieldCheck, HardHat, AlertTriangle, Leaf, Activity, Users } from "lucide-react";

export const Route = createFileRoute("/safety")({
  head: () => ({
    meta: [
      { title: "Safety & Environmental Policy — Rhinotec Construction" },
      { name: "description", content: "Zero and Beyond. 99% safety efficiency target. Daily toolbox talks, mandatory inductions, full PPE compliance on every site." },
      { property: "og:title", content: "Safety & Environmental Policy — Rhinotec" },
    ],
  }),
  component: Safety,
});

const commits = [
  { icon: AlertTriangle, t: "Eliminate Injuries", d: "Every assessment shaped by: how do we get everyone home safe today?" },
  { icon: Users, t: "Safety Awareness", d: "Genuine culture through training and open safety conversations." },
  { icon: Activity, t: "Safe = Efficient", d: "Managers accountable for HSE performance. Exemplary teams recognised." },
  { icon: HardHat, t: "Tools & Resources", d: "Every worker has the PPE, training and support they need." },
  { icon: ShieldCheck, t: "Build Capacity", d: "Workforce takes personal responsibility and speaks up on risk." },
  { icon: Leaf, t: "Zero & Beyond", d: "Zero injuries. Zero occupational illnesses. Applies to all." },
];

function Safety() {
  return (
    <Layout>
      <PageHero
        eyebrow="Safety policy"
        title="Safety is not a checkbox. It's our culture."
        sub='"Assess the risk first. Take steps to minimize the risk." Every person on every site, every day, goes home safe.'
      />

      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="rounded-2xl bg-gradient-orange p-8 text-white shadow-glow md:p-12">
          <div className="grid items-center gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">Target</div>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-5xl">99% Safety Efficiency</h2>
              <p className="mt-3 text-[13px] text-white/90">Across all operations. Zero and Beyond — we are not satisfied with meeting minimum requirements.</p>
            </div>
            <div className="rounded-xl bg-ink/30 p-5 backdrop-blur">
              <div className="font-display text-5xl font-bold">0</div>
              <div className="text-[11px] uppercase tracking-wider text-white/80">tolerated workplace injuries</div>
            </div>
          </div>
        </div>

        <h2 className="mt-14 mb-6 font-display text-2xl font-bold text-ink">Core commitments.</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {commits.map((c) => (
            <div key={c.t} className="rounded-lg border border-border bg-card p-5 shadow-card">
              <c.icon className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-display text-sm font-semibold text-ink">{c.t}</h3>
              <p className="mt-1 text-[11.5px] text-ink-soft">{c.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-bold text-ink">Daily safety practices</h3>
            <ul className="mt-4 space-y-3 text-[12.5px] text-ink-soft">
              {[
                ["Pre-Work Safety Talk", "Mandatory 5-minute briefing before any construction activity begins."],
                ["Safety Induction", "Every new worker, every site — before being permitted to start."],
                ["Continuous Training", "Refresher sessions led by our Safety & Environmental Officers."],
                ["Risk Assessment", "Formal hazard identification and control measures for every new task."],
              ].map(([t, d]) => (
                <li key={t} className="rounded-lg border border-border bg-card p-4">
                  <div className="font-display text-[13px] font-semibold text-ink">{t}</div>
                  <div className="mt-0.5">{d}</div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-ink">PPE — non-negotiable.</h3>
            <p className="mt-2 text-[12.5px] text-ink-soft">Mandatory across every active site:</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Safety helmets", "High-vis clothing", "Safety boots", "Protective gloves", "Eye protection", "Respiratory protection", "Full overalls"].map((p) => (
                <span key={p} className="rounded-full border border-primary/30 bg-accent px-3 py-1 text-[11px] font-medium text-primary-dark">{p}</span>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-border bg-gradient-to-br from-secondary to-accent p-5">
              <Leaf className="h-5 w-5 text-primary" />
              <h4 className="mt-2 font-display text-sm font-semibold text-ink">Environmental Responsibility</h4>
              <p className="mt-1 text-[11.5px] text-ink-soft">We minimize dust, noise and disturbance to communities, manage construction waste responsibly, and comply with all Zambian environmental regulations.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
