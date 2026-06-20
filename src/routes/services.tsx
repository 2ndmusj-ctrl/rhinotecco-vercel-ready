import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { Building2, PenTool, Layers, Droplets, Hammer, HardHat, Users, Cpu, Zap, Package, ArrowRight, Sun, Video, Snowflake, Wind, Thermometer, Wrench, Cog } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Rhinotec Construction" },
      { name: "description", content: "Construction, civil engineering, architectural, steel & materials, pump spares, equipment spares, PPE, labour hire, IT, electrical and general supply across Zambia." },
      { property: "og:title", content: "Our Services — Rhinotec Construction" },
    ],
  }),
  component: Services,
});

const services = [
  { icon: Building2, t: "Construction & Civil Engineering", d: "Residential, commercial, industrial and infrastructure. Structural concrete, reinforced steel, earthworks, full project management.", items: ["Houses, apartments, estates", "Offices, retail, warehouses", "Factories & industrial", "Roads, drainage, retaining walls"] },
  { icon: PenTool, t: "Architectural Services", d: "Design consultancy and technical drawings for residential, commercial and industrial projects.", items: ["Design & planning", "Technical documentation", "Engineering consultancy", "Sheet metal work"] },
  { icon: Sun, t: "Solar Installation", d: "Off-grid, hybrid and grid-tied solar systems — design, supply and commissioning.", items: ["PV array design", "Mounting & wiring", "Inverters & batteries", "Maintenance & monitoring"] },
  { icon: Video, t: "CCTV Installation", d: "Surveillance system design and installation for homes, businesses and industrial sites.", items: ["IP & analog cameras", "DVR / NVR setup", "Remote monitoring", "Cabling & power"] },
  { icon: Snowflake, t: "Refrigeration", d: "Commercial and industrial refrigeration supply, installation and servicing.", items: ["Display fridges", "Walk-in chillers", "Servicing & repair", "Gas top-up & leak repair"] },
  { icon: Wind, t: "Aircon Installation & Servicing", d: "Split, cassette and ducted air-conditioning — installation, cleaning and routine maintenance.", items: ["Split & cassette units", "Ducted systems", "Servicing & cleaning", "Repairs & gas refill"] },
  { icon: Thermometer, t: "Cold Room Installation & Servicing", d: "Insulated cold rooms for food, pharma and industrial storage — built, commissioned and maintained.", items: ["Panel cold rooms", "Refrigeration plant", "Temperature monitoring", "Servicing contracts"] },
  { icon: Zap, t: "Electrical Works", d: "Wiring, lighting, generators, inverters, solar and full power-system installations for any scale.", items: ["Residential & commercial wiring", "Industrial & factory wiring", "Solar, UPS & generators", "Inspections & certifications"] },
  { icon: Wrench, t: "Maintenance & Repairs", d: "Planned and reactive maintenance for electrical, mechanical and refrigeration systems.", items: ["Scheduled servicing", "Breakdown response", "Spares & replacement", "Site call-outs"] },
  { icon: Cog, t: "Industrial Machines", d: "Supply, installation and servicing of industrial machinery and associated control systems.", items: ["Supply & installation", "Mechanical fitting", "Control wiring", "Commissioning & service"] },
  { icon: Layers, t: "Steel Supply & Trading", d: "Certified steel with Technical Data Sheets — plates, sections, bars, grating, palisade.", items: ["Hardox, Vastrap, Galvanized", "Universal Beams & Columns", "Round / Square / Flat bars", "Grating & fencing"] },
  { icon: Droplets, t: "Pump Spares Supply", d: "Industrial pump spares for mining, processing, water and construction sectors.", items: ["Krebs slurry pumps", "Warman slurry pumps", "KSB water pumps", "Wear components"] },
  { icon: Hammer, t: "Hardware & Materials", d: "Cement, aggregates, bricks, tools and hardware to customer specifications.", items: ["Bricks & cement", "Aggregates", "Original tools", "Fixings & hardware"] },
  { icon: HardHat, t: "PPE Supply", d: "Personal protective equipment and safety wear — full packages to spec.", items: ["Helmets & high-vis", "Boots & gloves", "Eye & respiratory", "Overalls & harnesses"] },
  { icon: Users, t: "Labour Hire", d: "Vetted, trained and safety-inducted workers covered under the Workers' Compensation Act.", items: ["Civil labourers", "Electricians & mechanics", "Foremen & supervisors", "Safety officers"] },
  { icon: Cpu, t: "Computer & IT Services", d: "Maintenance, hardware supply and IT support for businesses.", items: ["Maintenance & repair", "Hardware supply", "Office equipment", "Custom IT solutions"] },
  { icon: Package, t: "General Supply", d: "ZPPA-registered (No. 66068) supplier of materials, hardware, office and industrial goods to public and private sectors.", items: ["Electrical materials", "Construction hardware", "Office & institutional", "Industrial & commercial"] },
];

function Services() {
  return (
    <Layout>
      <PageHero
        eyebrow="What we deliver"
        title="One partner. Eleven disciplines."
        sub="Construction, supply and engineering services for mining, residential, commercial, industrial and public clients — delivered by a fully certified, safety-focused team."
      />

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.t} className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow">
              <div className="absolute right-0 top-0 h-20 w-20 -translate-y-8 translate-x-8 rounded-full bg-accent transition group-hover:scale-150" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-orange text-white shadow-glow">
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-base font-bold text-ink">{s.t}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-ink-soft">{s.d}</p>
                  <ul className="mt-3 grid grid-cols-2 gap-1.5 text-[11px] text-ink-soft">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-1.5">
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" /> {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-gradient-ink p-8 text-white md:p-12">
          <div className="grid items-center gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <h3 className="font-display text-xl font-bold md:text-2xl">Need a quote or custom supply?</h3>
              <p className="mt-2 text-[12px] text-white/70">Tell us what you need — we'll prepare an itemized, transparent quotation and confirm delivery timelines.</p>
            </div>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground shadow-glow hover:bg-primary-dark">
              Request a Quote <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
