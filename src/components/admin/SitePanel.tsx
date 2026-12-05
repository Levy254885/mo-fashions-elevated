import { useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useRouter } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { saveSettings } from "@/lib/store.functions";
import type { SiteSettings } from "@/lib/settings";
import type { Product } from "@/lib/products";
import { Check, Field, ImageField, Text, inputCls } from "./ui";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <details className="border border-border p-4"><summary className="cursor-pointer font-serif text-xl">{title}</summary><div className="mt-4 space-y-3">{children}</div></details>;
}

export function SitePanel({ products }: { products: Product[] }) {
  const [s, setS] = useState<SiteSettings>(useStore().settings);
  const save = useServerFn(saveSettings);
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  type Obj = "hero" | "promo" | "feature" | "newsletter" | "contact";
  const set = (key: Obj, patch: object) => setS((v) => ({ ...v, [key]: { ...v[key], ...patch } }));
  const item = <K extends "categories" | "valueProps" | "testimonials">(key: K, i: number, patch: object) => setS((v) => ({ ...v, [key]: v[key].map((x, n) => (n === i ? { ...x, ...patch } : x)) }));

  async function submit() {
    setBusy(true); setMessage("");
    try {
      await save({ data: { ...s, announcements: s.announcements.map((a) => a.trim()).filter(Boolean), testimonials: s.testimonials.filter((t) => t.quote && t.name) } });
      await router.invalidate(); setMessage("Published. Refresh the store to see it.");
    } catch (err) { setMessage(err instanceof Error ? err.message : "Could not save."); }
    finally { setBusy(false); }
  }

  return <div className="max-w-3xl space-y-3">
    <Section title="Announcement bar"><Text label="One message per line" rows={5} value={s.announcements.join("\n")} onChange={(v) => setS({ ...s, announcements: v.split("\n") })} /></Section>
    <Section title="Main banner">
      <Text label="Small heading" value={s.hero.eyebrow} onChange={(v) => set("hero", { eyebrow: v })} />
      <Text label="Title" value={s.hero.title} onChange={(v) => set("hero", { title: v })} />
      <Text label="Highlighted word" value={s.hero.accent} onChange={(v) => set("hero", { accent: v })} />
      <Text label="Text" rows={2} value={s.hero.subtitle} onChange={(v) => set("hero", { subtitle: v })} />
      <Text label="Button text" value={s.hero.buttonText} onChange={(v) => set("hero", { buttonText: v })} />
      <ImageField label="Banner image" value={s.hero.image} onChange={(v) => set("hero", { image: v })} />
    </Section>
    <Section title="Promo / advert">
      <Check label="Show on homepage" checked={s.promo.enabled} onChange={(v) => set("promo", { enabled: v })} />
      <Text label="Small heading" value={s.promo.eyebrow} onChange={(v) => set("promo", { eyebrow: v })} />
      <Text label="Title" value={s.promo.title} onChange={(v) => set("promo", { title: v })} />
      <Text label="Text" rows={2} value={s.promo.text} onChange={(v) => set("promo", { text: v })} />
      <Text label="Button text" value={s.promo.buttonText} onChange={(v) => set("promo", { buttonText: v })} />
      <Text label="Button link (/shop or https://…)" value={s.promo.link} onChange={(v) => set("promo", { link: v })} />
      <ImageField label="Advert image" value={s.promo.image} onChange={(v) => set("promo", { image: v })} />
    </Section>
    <Section title="Category tiles">{s.categories.map((c, i) => <div key={i} className="border-t border-border pt-3 space-y-2"><Text label="Category name" value={c.title} onChange={(v) => item("categories", i, { title: v })} /><Text label="Tagline" value={c.tag} onChange={(v) => item("categories", i, { tag: v })} /><ImageField label="Image" value={c.image} onChange={(v) => item("categories", i, { image: v })} /></div>)}</Section>
    <Section title="Featured product section">
      <Check label="Show on homepage" checked={s.feature.enabled} onChange={(v) => set("feature", { enabled: v })} />
      <Field label="Product"><select value={s.feature.productId} onChange={(e) => set("feature", { productId: e.target.value })} className={inputCls}><option value="">Automatic</option>{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
      <Text label="Small heading" value={s.feature.eyebrow} onChange={(v) => set("feature", { eyebrow: v })} />
      <Text label="Text (blank uses the product description)" rows={3} value={s.feature.text} onChange={(v) => set("feature", { text: v })} />
      <ImageField label="Custom image (optional)" value={s.feature.image.startsWith("http") ? s.feature.image : ""} onChange={(v) => set("feature", { image: v })} />
    </Section>
    <Section title="Benefits strip">{s.valueProps.map((p, i) => <div key={i} className="grid sm:grid-cols-2 gap-3"><Text label="Title" value={p.title} onChange={(v) => item("valueProps", i, { title: v })} /><Text label="Description" value={p.desc} onChange={(v) => item("valueProps", i, { desc: v })} /></div>)}</Section>
    <Section title="Customer testimonials">
      <p className="text-sm text-muted-foreground">Add only real feedback from your customers. The section stays hidden while empty.</p>
      {s.testimonials.map((t, i) => <div key={i} className="border-t border-border pt-3 space-y-2"><Text label="Quote" rows={2} value={t.quote} onChange={(v) => item("testimonials", i, { quote: v })} /><Text label="Name" value={t.name} onChange={(v) => item("testimonials", i, { name: v })} /><Text label="Town" value={t.location} onChange={(v) => item("testimonials", i, { location: v })} /><button type="button" className="text-xs underline" onClick={() => setS({ ...s, testimonials: s.testimonials.filter((_, n) => n !== i) })}>Remove</button></div>)}
      <button type="button" className="btn-luxe-outline" onClick={() => setS({ ...s, testimonials: [...s.testimonials, { quote: "", name: "", location: "" }] })}>Add testimonial</button>
    </Section>
    <Section title="Newsletter section"><Check label="Show on homepage" checked={s.newsletter.enabled} onChange={(v) => set("newsletter", { enabled: v })} /><Text label="Title" value={s.newsletter.title} onChange={(v) => set("newsletter", { title: v })} /><Text label="Text" value={s.newsletter.text} onChange={(v) => set("newsletter", { text: v })} /></Section>
    <Section title="Contacts and footer">{([["email", "Public email address"], ["whatsapp", "WhatsApp number (e.g. 254712345678)"], ["till", "M-Pesa Till"], ["address", "Address"], ["hours", "Opening hours"], ["about", "Footer description"], ["instagram", "Instagram link"], ["facebook", "Facebook link"], ["tiktok", "TikTok link"]] as const).map(([k, label]) => <Text key={k} label={label} value={s.contact[k]} onChange={(v) => set("contact", { [k]: v })} />)}</Section>
    <div className="sticky bottom-0 bg-background border-t border-border py-3">{message && <p role="status" className="text-sm mb-2">{message}</p>}<button onClick={() => void submit()} disabled={busy} className="btn-luxe w-full disabled:opacity-50">{busy ? "Publishing…" : "Publish changes"}</button></div>
  </div>;
}
