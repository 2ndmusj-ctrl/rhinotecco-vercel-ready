import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { Phone, Mail, MapPin, MessageCircle, Building2, Clock } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Rhinotec Construction" },
      { name: "description", content: "Ndola, Copperbelt. +260 966 307 627 · rhinotecconstruction@gmail.com. We respond within 24 hours." },
      { property: "og:title", content: "Contact Rhinotec Construction" },
    ],
  }),
  component: Contact,
});

const inquiryTypes = ["Construction Project", "Materials Supply", "Labour Hire", "PPE Supply", "Equipment Spares", "Electrical Works", "General Supply", "Architectural Services", "Other"];

function Contact() {
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", type: inquiryTypes[0], message: "" });

  function buildWa() {
    const lines = [
      `Hello Rhinotec, I have an inquiry.`,
      ``,
      `Name: ${form.name || "—"}`,
      `Company: ${form.company || "—"}`,
      `Phone: ${form.phone || "—"}`,
      `Email: ${form.email || "—"}`,
      `Type: ${form.type}`,
      ``,
      `Details:`,
      form.message || "—",
    ];
    return `https://wa.me/260966307627?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function buildMail() {
    const body = `Name: ${form.name}\nCompany: ${form.company}\nPhone: ${form.phone}\nType: ${form.type}\n\n${form.message}`;
    return `mailto:rhinotecconstruction@gmail.com?subject=${encodeURIComponent("Inquiry — " + form.type)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <Layout>
      <PageHero
        eyebrow="Get in touch"
        title="Let's discuss your project."
        sub="Every inquiry is the start of a conversation. We respond within 24 hours during business days — call us directly for urgent requests."
      />

      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-5">
          {/* Contact info */}
          <aside className="space-y-3 md:col-span-2">
            <a href="tel:+260966307627" className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-card transition hover:border-primary/40">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gradient-orange text-white"><Phone className="h-4 w-4" /></div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">Call</div>
                <div className="font-display text-[13px] font-semibold text-ink">+260 966 307 627</div>
                <div className="text-[11px] text-ink-soft">+260 972 972 909</div>
              </div>
            </a>
            <a href="mailto:rhinotecconstruction@gmail.com" className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-card transition hover:border-primary/40">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gradient-orange text-white"><Mail className="h-4 w-4" /></div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">Email</div>
                <div className="font-display text-[12px] font-semibold text-ink break-all">rhinotecconstruction@gmail.com</div>
              </div>
            </a>
            <a href="mailto:rhinotecsales@outlook.com" className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-card transition hover:border-primary/40">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gradient-orange text-white"><Mail className="h-4 w-4" /></div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">Sales</div>
                <div className="font-display text-[12px] font-semibold text-ink break-all">rhinotecsales@outlook.com</div>
              </div>
            </a>
            <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gradient-orange text-white"><MapPin className="h-4 w-4" /></div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">Visit</div>
                <div className="text-[12px] text-ink">25624 Monkey Fountain<br/>Ndola, Copperbelt, Zambia</div>
                <div className="mt-1 text-[10.5px] text-ink-soft">Postal: 35714 Monkey Fountain Hillcrest Ext · 10101</div>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gradient-orange text-white"><Clock className="h-4 w-4" /></div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">Response time</div>
                <div className="text-[12px] text-ink">Within 24 hours on business days</div>
              </div>
            </div>

            <a
              href="https://wa.me/260966307627"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[oklch(0.65_0.18_150)] px-5 py-4 text-sm font-semibold text-white shadow-glow hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </aside>

          {/* Form */}
          <form
            onSubmit={(e) => { e.preventDefault(); window.open(buildWa(), "_blank"); }}
            className="rounded-2xl border border-border bg-card p-6 shadow-card md:col-span-3 md:p-8"
          >
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">Inquiry form</div>
            <h2 className="mt-1 font-display text-xl font-bold text-ink md:text-2xl">Tell us what you need.</h2>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Field label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
              <Field label="Company / Organisation" value={form.company} onChange={(v) => setForm({ ...form, company: v })} />
              <Field label="Phone" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
              <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-ink-soft">Type of inquiry</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-[13px] text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  {inquiryTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-ink-soft">Brief description</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  required
                  placeholder="Project scope, location, timing, or supply needs..."
                  className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-[13px] text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" className="inline-flex items-center gap-2 rounded-md bg-[oklch(0.65_0.18_150)] px-5 py-3 text-xs font-semibold text-white shadow-glow hover:opacity-95">
                <MessageCircle className="h-4 w-4" /> Send via WhatsApp
              </button>
              <a href={buildMail()} className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground hover:bg-primary-dark">
                <Mail className="h-4 w-4" /> Send via Email
              </a>
            </div>
            <p className="mt-3 text-[10.5px] text-ink-soft">By submitting you agree to be contacted regarding your inquiry. No spam — ever.</p>
          </form>
        </div>

        {/* Banking + registration ref */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-secondary p-6">
            <Building2 className="h-5 w-5 text-primary" />
            <h3 className="mt-2 font-display text-sm font-bold text-ink">Banking details</h3>
            <dl className="mt-3 grid grid-cols-2 gap-y-1.5 text-[11px]">
              <dt className="text-ink-soft">Bank</dt><dd className="text-ink">Access Bank Zambia</dd>
              <dt className="text-ink-soft">Account</dt><dd className="text-ink">Rhinotec Construction Limited</dd>
              <dt className="text-ink-soft">Kwacha No.</dt><dd className="text-ink">0040170000260</dd>
              <dt className="text-ink-soft">Branch</dt><dd className="text-ink">Ndola · Code 004</dd>
              <dt className="text-ink-soft">Swift</dt><dd className="text-ink">AZAMAZMLU</dd>
              <dt className="text-ink-soft">Intermediary</dt><dd className="text-ink">Citi New York · CITIUS33</dd>
            </dl>
          </div>
          <div className="rounded-xl border border-border bg-secondary p-6">
            <h3 className="font-display text-sm font-bold text-ink">Registration references</h3>
            <dl className="mt-3 grid grid-cols-2 gap-y-1.5 text-[11px]">
              <dt className="text-ink-soft">Companies Reg.</dt><dd className="text-ink">120220040767</dd>
              <dt className="text-ink-soft">TPIN</dt><dd className="text-ink">2000087093</dd>
              <dt className="text-ink-soft">ZPPA No.</dt><dd className="text-ink">66068</dd>
              <dt className="text-ink-soft">NCC No.</dt><dd className="text-ink">6BZCO-5008/NCC-2V1</dd>
              <dt className="text-ink-soft">NCC Grade</dt><dd className="text-ink">Grade 6, Category B</dd>
              <dt className="text-ink-soft">NAPSA</dt><dd className="text-ink">6398789</dd>
              <dt className="text-ink-soft">WCFCB</dt><dd className="text-ink">0004608199/301</dd>
              <dt className="text-ink-soft">CEEC</dt><dd className="text-ink">Citizen Owned</dd>
            </dl>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Field({ label, value, onChange, type = "text", required }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-ink-soft">{label}{required && <span className="text-primary"> *</span>}</label>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-[13px] text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
