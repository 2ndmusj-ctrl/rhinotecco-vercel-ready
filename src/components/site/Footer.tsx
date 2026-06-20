import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/rhinotec-logo.png";

export function Footer() {
  return (
    <footer className="mt-16 bg-[#1a1a1a] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <img src={logo} alt="" width={36} height={36} className="h-9 w-9" loading="lazy" />
            <div>
              <div className="font-display text-base tracking-wide">RHINOTEC</div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.25em] text-primary">Construction Ltd</div>
            </div>
          </div>
          <p className="text-[12px] leading-relaxed text-white/65">
            Small enough to listen. Big enough to deliver. Zambian-citizen owned.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-display text-[13px] tracking-wider text-primary">Explore</h4>
          <ul className="space-y-1.5 text-[12px] text-white/75">
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/projects" className="hover:text-primary">Projects</Link></li>
            <li><Link to="/compliance" className="hover:text-primary">Compliance</Link></li>
            <li><Link to="/safety" className="hover:text-primary">Safety</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display text-[13px] tracking-wider text-primary">Contact</h4>
          <ul className="space-y-2 text-[11px] text-white/75">
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
              <span>+260 966 307 627<br />+260 972 972 909</span>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
              <span>rhinotecconstruction@gmail.com</span>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
              <span>rhinotecsales@outlook.com</span>
            </li>
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
              <span>25624 Monkey Fountain, Ndola, Zambia</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display text-[13px] tracking-wider text-primary">Certified</h4>
          <div className="flex flex-wrap gap-1.5 text-[10px]">
            {["NCC G6-B", "ZPPA 66068", "ZRA", "NAPSA", "PACRA", "WCFCB"].map((c) => (
              <span key={c} className="rounded border border-white/15 bg-white/5 px-2 py-1 font-semibold uppercase tracking-wider text-white/80">{c}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-[10px] text-white/55 md:flex-row">
          <p>© {new Date().getFullYear()} Rhinotec Construction Limited. All rights reserved.</p>
          <p>Reg. No. 120220040767 · TPIN 2000087093</p>
        </div>
      </div>
    </footer>
  );
}
