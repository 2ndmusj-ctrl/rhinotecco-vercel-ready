import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, HardHat, Zap, Building2, PenTool, Layers, Droplets, Hammer, Users, Cpu, Package,
  Phone, Mail, MapPin, CheckCircle2, Sun, Video, Snowflake, Wind, Thermometer, Wrench, Cog,
} from "lucide-react";
import { Layout } from "@/components/site/Layout";
import hero from "@/assets/hero-rebar.png";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rhinotec Construction — Building Zambia's Future" },
      { name: "description", content: "Zambian-citizen owned construction, civil, solar, electrical and supply company based in Ndola, Copperbelt." },
      { property: "og:title", content: "Rhinotec Construction — Building Zambia's Future" },
      { property: "og:image", content: hero },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Building2,   title: "Construction & Civil Engineering",   desc: "Residential, commercial, industrial and infrastructure — structural concrete, reinforced steel, earthworks and full project management.", items: ["Houses, apartments, estates", "Offices, retail, warehouses", "Factories & industrial", "Roads, drainage, retaining walls"] },
  { icon: PenTool,     title: "Architectural Services",             desc: "Design consultancy and technical drawings for residential, commercial and industrial projects.", items: ["Design & planning", "Technical documentation", "Engineering consultancy", "Sheet metal work"] },
  { icon: Sun,         title: "Solar Installation",                 desc: "Off-grid, hybrid and grid-tied solar systems — design, supply, install and commission.", items: ["PV array design", "Mounting & wiring", "Inverters & batteries", "Maintenance & monitoring"] },
  { icon: Video,       title: "CCTV Installation",                  desc: "Surveillance system design and installation for homes, businesses and industrial sites.", items: ["IP & analog cameras", "DVR / NVR setup", "Remote monitoring", "Cabling & power"] },
  { icon: Snowflake,   title: "Refrigeration",                      desc: "Commercial and industrial refrigeration — supply, installation and servicing.", items: ["Display fridges", "Walk-in chillers", "Servicing & repair", "Gas top-up & leak repair"] },
  { icon: Wind,        title: "Aircon Installation & Servicing",    desc: "Split, cassette and ducted air-conditioning — installation, cleaning and routine maintenance.", items: ["Split & cassette units", "Ducted systems", "Servicing & cleaning", "Repairs & gas refill"] },
  { icon: Thermometer, title: "Cold Room Installation & Servicing", desc: "Insulated cold rooms for food, pharma and industrial storage — built, commissioned and maintained.", items: ["Panel cold rooms", "Refrigeration plant", "Temperature monitoring", "Servicing contracts"] },
  { icon: Zap,         title: "Electrical Works",                   desc: "Wiring, lighting, generators, inverters, solar and full power-system installations for any scale.", items: ["Residential & commercial wiring", "Industrial & factory wiring", "Solar, UPS & generators", "Inspections & certifications"] },
  { icon: Wrench,      title: "Maintenance & Repairs",              desc: "Planned and reactive maintenance for electrical, mechanical and refrigeration systems.", items: ["Scheduled servicing", "Breakdown response", "Spares & replacement", "Site call-outs"] },
  { icon: Cog,         title: "Industrial Machines",                desc: "Supply, installation and servicing of industrial machinery and associated control systems.", items: ["Supply & installation", "Mechanical fitting", "Control wiring", "Commissioning & service"] },
  { icon: Layers,      title: "Steel Supply & Trading",             desc: "Certified steel with Technical Data Sheets — plates, sections, bars, grating, palisade.", items: ["Hardox, Vastrap, Galvanized", "Universal Beams & Columns", "Round / Square / Flat bars", "Grating & fencing"] },
  { icon: Droplets,    title: "Pump Spares Supply",                 desc: "Industrial pump spares for mining, processing, water and construction sectors.", items: ["Krebs slurry pumps", "Warman slurry pumps", "KSB water pumps", "Wear components"] },
  { icon: Hammer,      title: "Hardware & Materials",               desc: "Cement, aggregates, bricks, tools and hardware to customer specifications.", items: ["Bricks & cement", "Aggregates", "Original tools", "Fixings & hardware"] },
  { icon: HardHat,     title: "PPE Supply",                         desc: "Personal protective equipment and safety wear — full packages to spec.", items: ["Helmets & high-vis", "Boots & gloves", "Eye & respiratory", "Overalls & harnesses"] },
  { icon: Users,       title: "Labour Hire",                        desc: "Vetted, trained and safety-inducted workers covered under the Workers' Compensation Act.", items: ["Civil labourers", "Electricians & mechanics", "Foremen & supervisors", "Safety officers"] },
  { icon: Cpu,         title: "Computer & IT Services",             desc: "Maintenance, hardware supply and IT support for businesses.", items: ["Maintenance & repair", "Hardware supply", "Office equipment", "Custom IT solutions"] },
  { icon: Package,     title: "General Supply",                     desc: "ZPPA-registered (No. 66068) supplier of materials, hardware, office and industrial goods to public and private sectors.", items: ["Electrical materials", "Construction hardware", "Office & institutional", "Industrial & commercial"] },
];

const certs = ["NCC Grade 6 · Cat B", "ZPPA 66068", "ZRA Tax Cleared", "NAPSA Compliant", "PACRA Registered", "WCFCB Insured"];

function Index() {
  const featured = projects;


  return (
    <Layout>
      {/* ============== HERO BENTO ============== */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-4 pt-4 pb-6 md:pt-8 md:pb-10">
          <div className="grid grid-cols-6 gap-2.5 md:gap-3">

            {/* Hero block */}
            <div className="a-rise col-span-6 lg:col-span-4 lg:row-span-2 relative overflow-hidden rounded-2xl bg-[#1a1a1a] text-white min-h-[380px] md:min-h-[480px]">
              <img
                src={hero}
                alt="Construction site Copperbelt Zambia"
                className="absolute inset-0 h-full w-full object-cover opacity-45 grayscale-[20%] scale-105 transition-transform duration-[1200ms] hover:scale-110"
                width={1600} height={1100}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/55 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a]/70 via-transparent to-transparent" />

              <div className="relative z-10 flex h-full flex-col justify-end p-5 md:p-9">
                <span className="a-fade d-1 mb-4 inline-flex w-fit items-center gap-2 bg-primary px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.28em] text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                  Copperbelt · Zambia
                </span>
                <h1 className="a-rise d-1 font-display text-[40px] leading-[0.88] tracking-tight md:text-7xl lg:text-[88px]">
                  Building Zambia's<br/>
                  <span className="text-primary">Future</span> — one<br/>
                  structure at a time.
                </h1>
                <p className="a-rise d-2 mt-4 max-w-md text-[12.5px] leading-relaxed text-white/70 md:text-[13.5px]">
                  Zambian-citizen owned. NCC Grade 6 certified. Civil engineering, procurement & multi-disciplinary construction.
                </p>
                <div className="a-rise d-3 mt-5 flex flex-wrap gap-2.5">
                  <Link
                    to="/contact"
                    className="hover-lift inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-[15px] tracking-wider text-white shadow-glow"
                  >
                    Get a Free Quote <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/services"
                    className="hover-lift inline-flex items-center gap-2 border border-white/25 bg-white/5 px-5 py-3 font-display text-[15px] tracking-wider text-white backdrop-blur hover:bg-white hover:text-[#1a1a1a]"
                  >
                    View Services
                  </Link>
                </div>
              </div>
            </div>

            {/* Stat 1 */}
            <div className="a-pop d-1 col-span-3 lg:col-span-2 flex flex-col justify-center rounded-2xl border border-border bg-white p-4 text-center hover-lift hover:border-primary/50 md:p-6">
              <span className="font-display text-4xl tracking-tight text-primary md:text-5xl">Grade 6</span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.22em] text-ink-soft md:text-[10px]">NCC Cat B Certified</span>
            </div>

            {/* Stat 2 (filled ember) */}
            <div className="a-pop d-2 col-span-3 lg:col-span-2 flex flex-col justify-center rounded-2xl bg-gradient-orange p-4 text-center text-white shadow-glow md:p-6">
              <span className="font-display text-4xl tracking-tight md:text-5xl">100%</span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.22em] text-white/85 md:text-[10px]">Zambian-Citizen Owned</span>
            </div>

            {/* Mini service tile */}
            <Link
              to="/services"
              className="a-pop d-3 col-span-3 lg:col-span-2 group rounded-2xl border border-border bg-white p-4 hover-lift hover:border-primary/50 md:p-6"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-white md:h-10 md:w-10">
                <Building2 className="h-4.5 w-4.5 md:h-5 md:w-5" />
              </div>
              <h3 className="mt-3 font-display text-lg tracking-wide text-ink md:text-xl">Construction & Civil</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-ink-soft md:text-[12px]">Structural concrete and industrial infrastructure.</p>
            </Link>

            {/* Mini service tile */}
            <Link
              to="/services"
              className="a-pop d-4 col-span-3 lg:col-span-2 group rounded-2xl border border-border bg-white p-4 hover-lift hover:border-primary/50 md:p-6"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-white md:h-10 md:w-10">
                <HardHat className="h-4.5 w-4.5 md:h-5 md:w-5" />
              </div>
              <h3 className="mt-3 font-display text-lg tracking-wide text-ink md:text-xl">Labour Hire</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-ink-soft md:text-[12px]">Vetted, inducted, insured workforce.</p>
            </Link>
          </div>
        </div>

        {/* Certs marquee */}
        <div className="relative overflow-hidden border-y border-border bg-[#1a1a1a] py-2.5">
          <div className="marquee flex w-max gap-8 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
            {[...certs, ...certs, ...certs].map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-primary" /> {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============== WELCOME ============== */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <div className="grid gap-6 md:grid-cols-5 md:gap-10">
          <div className="md:col-span-2">
            <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-primary">Welcome</div>
            <h2 className="mt-2 font-display text-3xl tracking-tight text-ink md:text-5xl text-balance">
              Your long-term building partner in Zambia.
            </h2>
          </div>
          <div className="space-y-3 text-[13px] leading-relaxed text-ink-soft md:col-span-3 md:text-[14px]">
            <p>
              Rhinotec Construction Limited is a fully registered, compliant and certified construction company proudly headquartered in Ndola. Since October 2022 we've delivered high-quality construction, civil engineering, architectural, procurement and general supply services across Zambia.
            </p>
            <p>
              We are not just contractors — we are your long-term building partner. Every project receives the same dedication, precision and professionalism that defines our reputation in the Copperbelt and beyond.
            </p>
            <p className="font-display text-lg tracking-wide text-primary">
              "Small enough to listen. Big enough to deliver."
            </p>
          </div>
        </div>
      </section>

      {/* ============== SERVICES BENTO ============== */}
      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4 md:mb-10">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-primary">What we do</div>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-ink md:text-5xl">End-to-end capability.</h2>
            </div>
            <Link to="/services" className="underline-grow inline-flex items-center gap-1 font-display text-sm tracking-wider text-primary hover:text-primary-dark">
              All services <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 md:gap-3">
            {services.map((s, i) => (
              <Link
                key={s.title}
                to="/services"
                className={`a-pop d-${(i % 6) + 1} group relative flex flex-col rounded-xl border border-border bg-card p-4 hover-lift hover:border-primary/50 hover:shadow-card md:p-5`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[15px] leading-tight tracking-wide text-ink md:text-base">{s.title}</h3>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">{s.desc}</p>
                  </div>
                </div>
                <ul className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1 text-[10.5px] text-ink-soft">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-start gap-1.5">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" /> {it}
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ============== PROJECTS BENTO ============== */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4 md:mb-10">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-primary">Recent work</div>
            <h2 className="mt-2 font-display text-3xl tracking-tight text-ink md:text-5xl">Projects in motion.</h2>
          </div>
          <Link to="/projects" className="underline-grow inline-flex items-center gap-1 font-display text-sm tracking-wider text-primary hover:text-primary-dark">
            View portfolio <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-6 gap-2 md:gap-3">
          {featured.map((p, i) => {
            const big = i % 7 === 0;
            return (
              <Link
                key={p.slug}
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className={`a-pop d-${(i % 6) + 1} group relative overflow-hidden rounded-xl border border-border bg-[#1a1a1a] hover-lift hover:border-primary/50 ${
                  big
                    ? "col-span-6 md:col-span-4 md:row-span-2 aspect-[16/11] md:aspect-auto md:min-h-[380px]"
                    : "col-span-3 md:col-span-2 aspect-[4/3]"
                }`}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/30 to-transparent" />
                <span className="absolute left-2 top-2 bg-primary px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.18em] text-white md:left-3 md:top-3 md:px-2 md:py-1 md:text-[9px]">
                  {p.category}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-3 md:p-5">
                  <h3 className={`font-display tracking-wide text-white ${big ? "text-xl md:text-4xl" : "text-[13px] md:text-lg"}`}>
                    {p.title}
                  </h3>
                  {big && (
                    <p className="mt-1.5 line-clamp-2 max-w-md text-[12px] text-white/70 md:text-[13px]">{p.summary}</p>
                  )}
                  <div className="mt-1.5 inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.2em] text-primary opacity-90 md:opacity-0 md:transition-opacity md:duration-300 md:group-hover:opacity-100">
                    View <ArrowRight className="h-2.5 w-2.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </section>

      {/* ============== WHY US ============== */}
      <section className="bg-[#1a1a1a] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
          <div className="mb-6 max-w-2xl md:mb-10">
            <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-primary">Why choose Rhinotec</div>
            <h2 className="mt-2 font-display text-3xl tracking-tight md:text-5xl">Compliant. Capable. Committed.</h2>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 md:gap-3">
            {[
              { t: "Fully Compliant",       d: "Active NCC, ZPPA, ZRA, NAPSA & WCFCB registrations." },
              { t: "Zambian-Citizen Owned", d: "100% locally owned. Your project invests in Zambia." },
              { t: "Multi-Disciplinary",    d: "Civil, electrical, mechanical, procurement — one partner." },
              { t: "Safety First",          d: "Daily briefings, inductions, Zero & Beyond policy." },
              { t: "Nationwide Network",    d: "Local and international agents — any scale, any site." },
              { t: "Trained Team",          d: "Engineers, foremen, electricians, mechanics — continuously trained." },
            ].map((c, i) => (
              <div key={c.t} className={`a-pop d-${(i % 6) + 1} rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur transition hover:border-primary/50 hover:bg-white/[0.07] md:p-5`}>
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <h3 className="mt-2.5 font-display text-lg tracking-wide">{c.t}</h3>
                <p className="mt-1 text-[12px] leading-relaxed text-white/65">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== CTA ============== */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-orange p-6 text-white shadow-glow md:p-12">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-16 -left-12 h-56 w-56 rounded-full bg-[#1a1a1a]/15" />
          <div className="relative grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <h2 className="font-display text-3xl tracking-tight md:text-5xl text-balance">Ready to build something significant?</h2>
              <p className="mt-3 max-w-md text-[13px] text-white/90 md:text-[14px]">Full construction team, certified materials supplier, or trusted labour-hire partner — we're ready to deliver.</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <a href="tel:+260966307627" className="hover-lift flex items-center gap-3 rounded-lg bg-[#1a1a1a] px-4 py-3 text-white hover:bg-black">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-white/10 text-primary">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="leading-tight">
                  <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/60">Direct call</div>
                  <div className="font-display text-lg tracking-wide">+260 966 307 627</div>
                </div>
              </a>
              <a href="mailto:rhinotecconstruction@gmail.com" className="hover-lift flex items-center gap-3 rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-white backdrop-blur hover:bg-white/20">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-white/15">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="leading-tight">
                  <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/70">General email</div>
                  <div className="font-display text-[15px] tracking-wide break-all">rhinotecconstruction@gmail.com</div>
                </div>
              </a>
              <a href="mailto:rhinotecsales@outlook.com" className="hover-lift flex items-center gap-3 rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-white backdrop-blur hover:bg-white/20">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-white/15">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="leading-tight">
                  <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/70">Sales email</div>
                  <div className="font-display text-[15px] tracking-wide break-all">rhinotecsales@outlook.com</div>
                </div>
              </a>
              <div className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 text-white/90 backdrop-blur">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-white/15">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="leading-tight">
                  <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/70">Office</div>
                  <div className="font-display text-lg tracking-wide">Ndola, Zambia</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
