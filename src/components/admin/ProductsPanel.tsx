import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useRouter } from "@tanstack/react-router";
import { Pencil, Trash2, X } from "lucide-react";
import { deleteAdminProduct, saveAdminProduct } from "@/lib/orders.functions";
import { categories, type Product } from "@/lib/products";
import { fmtKsh } from "@/lib/cart";
import { Check, Field, Text, Upload, inputCls } from "./ui";

const blank = { id: "", name: "", price: "", compareAt: "", category: "Shapewear", tag: "", gallery: [] as string[], short: "", description: "", features: "", care: "", fabric: "", sizes: "S, M, L, XL", colorNames: "", stock: "", featured: false, active: true };
type Form = typeof blank;
const split = (v: string, by: RegExp) => v.split(by).map((x) => x.trim()).filter(Boolean);

export function ProductsPanel({ products, reload }: { products: Product[]; reload: () => Promise<void> }) {
  const save = useServerFn(saveAdminProduct);
  const remove = useServerFn(deleteAdminProduct);
  const router = useRouter();
  const [form, setForm] = useState<Form>(blank);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState("");
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));

  function edit(p: Product) {
    setMessage("");
    setForm({ id: p.id, name: p.name, price: String(p.price), compareAt: p.compareAt ? String(p.compareAt) : "", category: p.category, tag: p.tag ?? "", gallery: p.gallery ?? [], short: p.short, description: p.description, features: p.features.join("\n"), care: (p.care ?? []).join("\n"), fabric: p.fabric ?? "", sizes: p.sizes.join(", "), colorNames: (p.colorNames ?? []).join(", "), stock: p.stock == null ? "" : String(p.stock), featured: !!p.featured, active: p.active !== false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submit(e: FormEvent) {
    e.preventDefault(); setMessage("");
    if (!form.gallery.length) return setMessage("Add at least one image.");
    let id = form.id;
    if (!id) {
      const slug = form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100);
      id = products.some((p) => p.id === slug) ? `${slug}-${Date.now().toString(36)}` : slug;
    }
    setBusy(true);
    try {
      await save({ data: { id, name: form.name, price: Math.round(Number(form.price)), compareAt: form.compareAt ? Math.round(Number(form.compareAt)) : null, category: form.category, tag: form.tag, image: form.gallery[0], gallery: form.gallery, short: form.short, description: form.description, features: split(form.features, /\n/), care: split(form.care, /\n/), fabric: form.fabric, sizes: split(form.sizes, /,/), colorNames: split(form.colorNames, /,/), stock: form.stock === "" ? null : Math.round(Number(form.stock)), featured: form.featured, active: form.active } });
      setForm(blank); setMessage("Saved. It's now on the store."); await reload(); await router.invalidate();
    } catch (err) { setMessage(err instanceof Error ? err.message : "Could not save."); }
    finally { setBusy(false); }
  }

  async function destroy(p: Product) {
    if (!window.confirm(`Delete ${p.name}?`)) return;
    try { await remove({ data: { id: p.id } }); await reload(); await router.invalidate(); }
    catch (err) { setMessage(err instanceof Error ? err.message : "Could not delete."); }
  }

  const shown = products.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()));

  return <div className="grid lg:grid-cols-[minmax(0,1fr)_440px] gap-8 items-start">
    <section className="space-y-3 order-2 lg:order-1">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" className={inputCls} />
      <div className="border border-border divide-y divide-border">
        {shown.map((p) => <div key={p.id} className="flex items-center gap-3 p-3 text-sm"><img src={p.image} alt="" className="h-14 w-12 object-cover" /><div className="flex-1 min-w-0"><p className="font-medium truncate">{p.name}</p><p className="text-xs text-muted-foreground">{p.category} · {fmtKsh(p.price)} · {p.active ? "Live" : "Draft"}{p.stock != null && ` · ${p.stock} in stock`}{p.featured && " · Featured"}</p></div><button aria-label={`Edit ${p.name}`} onClick={() => edit(p)}><Pencil className="h-4 w-4" /></button><button aria-label={`Delete ${p.name}`} onClick={() => void destroy(p)} className="text-red-700"><Trash2 className="h-4 w-4" /></button></div>)}
        {!shown.length && <p className="p-6 text-sm text-muted-foreground">No products to show. Until you add your first product, the store shows samples.</p>}
      </div>
    </section>
    <form onSubmit={submit} className="border border-border p-5 space-y-3 order-1 lg:order-2">
      <h2 className="font-serif text-2xl">{form.id ? "Edit product" : "Add product"}</h2>
      <Field label="Name"><input required value={form.name} onChange={(e) => set("name", e.target.value)} className={inputCls} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Price (KSh)"><input required type="number" min="0" value={form.price} onChange={(e) => set("price", e.target.value)} className={inputCls} /></Field>
        <Field label="Was price (optional)"><input type="number" min="0" value={form.compareAt} onChange={(e) => set("compareAt", e.target.value)} className={inputCls} /></Field>
        <Field label="Category"><input required list="cats" value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls} /><datalist id="cats">{categories.map((c) => <option key={c} value={c} />)}</datalist></Field>
        <Field label="Stock (blank = unlimited)"><input type="number" min="0" value={form.stock} onChange={(e) => set("stock", e.target.value)} className={inputCls} /></Field>
      </div>
      <Text label="Badge, e.g. New or Sale" value={form.tag} onChange={(v) => set("tag", v)} />
      <Text label="Sizes (separate with commas)" value={form.sizes} onChange={(v) => set("sizes", v)} />
      <Text label="Colours (separate with commas)" value={form.colorNames} onChange={(v) => set("colorNames", v)} />
      <Field label="Short description"><input required maxLength={300} value={form.short} onChange={(e) => set("short", e.target.value)} className={inputCls} /></Field>
      <Field label="Full description"><textarea required rows={4} maxLength={3000} value={form.description} onChange={(e) => set("description", e.target.value)} className={inputCls} /></Field>
      <Text label="Features (one per line)" rows={3} value={form.features} onChange={(v) => set("features", v)} />
      <Text label="Fabric" value={form.fabric} onChange={(v) => set("fabric", v)} />
      <Text label="Care instructions (one per line)" rows={3} value={form.care} onChange={(v) => set("care", v)} />
      <Upload multiple label="Add images (first one is the cover)" onUploaded={(u) => setForm((f) => ({ ...f, gallery: [...f.gallery, ...u].slice(0, 8) }))} />
      <div className="flex flex-wrap gap-2">{form.gallery.map((src, i) => <div key={src} className="relative"><button type="button" title="Make cover" onClick={() => set("gallery", [src, ...form.gallery.filter((x) => x !== src)])}><img src={src} alt="" className={`h-20 w-16 object-cover border-2 ${i === 0 ? "border-ink" : "border-transparent"}`} /></button><button type="button" aria-label="Remove image" onClick={() => set("gallery", form.gallery.filter((x) => x !== src))} className="absolute -top-1 -right-1 bg-white border rounded-full"><X className="h-3 w-3" /></button></div>)}</div>
      <Check label="Feature on homepage" checked={form.featured} onChange={(v) => set("featured", v)} />
      <Check label="Visible on the store" checked={form.active} onChange={(v) => set("active", v)} />
      {message && <p role="status" className="text-sm">{message}</p>}
      <button disabled={busy} className="btn-luxe w-full disabled:opacity-50">{busy ? "Saving…" : "Save product"}</button>
      {form.id && <button type="button" className="btn-luxe-outline w-full" onClick={() => setForm(blank)}>Cancel editing</button>}
    </form>
  </div>;
}
