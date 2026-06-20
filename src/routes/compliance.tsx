import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { ShieldCheck, FileCheck2 } from "lucide-react";

export const Route = createFileRoute("/compliance")({
  head: () => ({
    meta: [
      { title: "Compliance & Credentials — Rhinotec Construction" },
      { name: "description", content: "PACRA, ZRA, NCC Grade 6B, ZPPA, NAPSA and Workers' Compensation Fund — all certifications actively maintained." },
      { property: "og:title", content: "Compliance & Credentials — Rhinotec" },
    ],
  }),
  component: Compliance,
});

const certs = [
  { auth: "PACRA", t: "Certificate of Incorporation", ref: "120220040767", note: "Companies Act 2017. Issued 19 Oct 2022 by the Deputy Registrar of Companies." },
  { auth: "PACRA", t: "Certificate of Share Capital", ref: "K15,000 · 15,000 shares", note: "Ordinary shares at K1.00 per share. Issued 19 Oct 2022." },
  { auth: "ZRA", t: "General Tax Clearance Certificate", ref: "TPIN 2000087093", note: "Under Section 81B of the Income Tax Act. Required for public tenders." },
  { auth: "NCC", t: "Contractor Registration — Grade 6, Category B", ref: "6BZCO-5008/NCC-2V1", note: "General Building and Housing. Zambian-Citizen Owned. NCC Act No. 10 of 2020." },
  { auth: "WCFCB", t: "Employer Compliance Certificate", ref: "ECN_0000097398", note: "Workers' Compensation Act No. 10 of 1999. All workers fully insured on site." },
  { auth: "NAPSA", t: "Compliance Certificate", ref: "Employer No. 6398789", note: "Full pension contributions for every employee." },
  { auth: "ZPPA", t: "Supplier Registration", ref: "No. 66068", note: "Public Procurement Act No. 12 of 2008. CEEC category: Citizen Owned." },
];

function Compliance() {
  return (
    <Layout>
      <PageHero
        eyebrow="Compliance"
        title="One of Zambia's most thoroughly certified construction companies."
        sub="Every registration, certificate and license is actively maintained. We are eligible for government contracts, public procurement tenders, and private sector projects requiring verified credentials."
      />

      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-3 md:grid-cols-2">
          {certs.map((c) => (
            <div key={c.t} className="group rounded-xl border border-border bg-card p-5 shadow-card transition hover:border-primary/40">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-gradient-orange text-white">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-dark">{c.auth}</span>
                    <span className="text-[10px] text-ink-soft">{c.ref}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[14px] font-bold text-ink">{c.t}</h3>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">{c.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-gradient-ink p-8 text-white md:p-12">
          <div className="flex items-start gap-5">
            <ShieldCheck className="h-10 w-10 text-primary-light" />
            <div>
              <h3 className="font-display text-xl font-bold md:text-2xl">Need a copy for procurement?</h3>
              <p className="mt-2 text-[12.5px] text-white/75">All registrations and certificates are renewed and maintained continuously. Contact us to receive specific certificate copies for your tender or due-diligence package.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
