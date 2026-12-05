import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, MessageCircle, MapPin, Clock, Phone, Mail } from "lucide-react";

import { useStore } from "@/lib/store";

export function Footer() {
  const { contact } = useStore().settings;
  const socials = [[Instagram, contact.instagram, "Instagram"], [Facebook, contact.facebook, "Facebook"], [Twitter, contact.tiktok, "TikTok"], [MessageCircle, `https://wa.me/${contact.whatsapp}`, "WhatsApp"]] as const;
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <div className="font-serif text-2xl text-white">
              MO<span className="text-gold">.</span>FASHIONS
            </div>
            <p className="mt-4 text-sm text-white/60 max-w-xs">
              {contact.about}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.filter(([, href]) => href).map(([I, href, label]) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer"
                  className="h-9 w-9 border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <Column title="Shop" links={[
            { label: "Shop All", to: "/shop" },
            { label: "Shapewear", to: "/shop", search: { q: "", category: "Shapewear", sort: "featured" } },
            { label: "Activewear", to: "/shop", search: { q: "", category: "Activewear", sort: "featured" } },
            { label: "Bras", to: "/shop", search: { q: "", category: "Bras", sort: "featured" } },
            { label: "Plus Size", to: "/shop", search: { q: "", category: "Plus Size", sort: "featured" } },
            { label: "Waist Trainers", to: "/shop", search: { q: "", category: "Waist Trainers", sort: "featured" } },
          ]} />

          <Column title="Help" links={[
            { label: "Track Order", to: "/track" },
            { label: "Size Guide", to: "/size-guide" },
            { label: "Shipping & Delivery", to: "/shipping" },
            { label: "Returns & Exchanges", to: "/returns" },
            { label: "FAQs", to: "/faq" },
            { label: "Journal", to: "/blog" },
            { label: "Contact", to: "/contact" },
            { label: "About", to: "/about" },
          ]} />

          <div>
            <h4 className="text-[0.72rem] tracking-[0.22em] uppercase text-white font-semibold mb-5">Visit / Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" /><span>{contact.address}</span></li>
              <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-gold shrink-0" /><a href={`mailto:${contact.email}`} className="hover:text-gold break-all">{contact.email}</a></li>
              <li className="flex gap-3"><Clock className="h-4 w-4 mt-0.5 text-gold shrink-0" /><span>{contact.hours}</span></li>
              <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-gold shrink-0" /><a href={`https://wa.me/${contact.whatsapp}`} className="hover:text-gold">WhatsApp +{contact.whatsapp}</a></li>
              <li className="flex gap-3"><span className="h-4 w-4 mt-0.5 text-gold shrink-0 text-xs font-bold">M</span><span>M-Pesa Till <span className="text-white font-semibold">{contact.till}</span></span></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} MO Fashions Kenya. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <Link to="/faq" className="hover:text-white">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

type LinkItem = { label: string; to: string; search?: Record<string, string> };
function Column({ title, links }: { title: string; links: LinkItem[] }) {
  return (
    <div>
      <h4 className="text-[0.72rem] tracking-[0.22em] uppercase text-white font-semibold mb-5">{title}</h4>
      <ul className="space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            {l.search ? (
              <Link to={l.to} search={l.search as never} className="hover:text-gold transition-colors">{l.label}</Link>
            ) : (
              <Link to={l.to} className="hover:text-gold transition-colors">{l.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
