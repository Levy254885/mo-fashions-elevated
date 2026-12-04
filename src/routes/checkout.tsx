import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useCart, fmtKsh } from "@/lib/cart";
import { countyNames, getCounty, estimateDelivery } from "@/lib/counties";
import { whatsappUrl } from "@/lib/whatsapp";
import { createOrder } from "@/lib/orders.functions";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  component: WhatsAppCheckoutPage,
  head: () => ({
    meta: [
      { title: "Order on WhatsApp — MO Fashions Kenya" },
      { name: "description", content: "Send your MO Fashions order details to our team on WhatsApp." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function WhatsAppCheckoutPage() {
  const { detailed, subtotal } = useCart();
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", county: "Nairobi", notes: "" });
  const [error, setError] = useState("");
  const { whatsapp } = useStore().settings.contact;
  const shipping = subtotal >= 5000 ? 0 : getCounty(form.county).fee;
  const estimate = estimateDelivery(form.county);

  function sendToWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!detailed.length) return;

    const itemLines = detailed.map((item) =>
      `• ${item.product.name}${item.size ? ` (size ${item.size})` : ""} × ${item.qty} — ${fmtKsh(item.product.price * item.qty)}`,
    );
    const orderNumber = `MO-${Date.now().toString().slice(-8)}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
    const message = [
      "Hi MO Fashions! I'd like to place an order:",
      `Order number: ${orderNumber}`,
      "",
      ...itemLines,
      "",
      `Subtotal: ${fmtKsh(subtotal)}`,
      `Estimated delivery to ${form.county}: ${shipping === 0 ? "Free" : fmtKsh(shipping)} (${estimate.range})`,
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Delivery address: ${form.address.trim()}, ${form.city.trim()}, ${form.county}`,
      ...(form.notes.trim() ? [`Notes: ${form.notes.trim()}`] : []),
    ].join("\n");

    setError("");
    window.open(whatsappUrl(message, whatsapp), "_blank", "noopener,noreferrer");
    void createOrder({ data: { order_number: orderNumber, customer_name: form.name, customer_email: "", customer_phone: form.phone, address: form.address, city: form.city, county: form.county, notes: form.notes, items: detailed.map((i) => ({ id: i.id, name: i.product.name, price: i.product.price, qty: i.qty, size: i.size ?? null })), subtotal, shipping, total: subtotal + shipping, payment_method: "whatsapp" } })
      .catch(() => setError("Your WhatsApp message is ready, but we couldn't save the order for tracking. Please still send the message."));
  }

  if (detailed.length === 0) {
    return <><AnnouncementBar /><Header /><main className="min-h-[60vh] grid place-items-center px-6 py-24 text-center"><div><h1 className="font-serif text-4xl">Your bag is empty</h1><p className="mt-3 text-sm text-muted-foreground">Add items before sending an order request.</p><Link to="/shop" className="btn-luxe mt-8 inline-flex">Shop the Edit</Link></div></main><Footer /></>;
  }

  return <><AnnouncementBar /><Header /><main className="bg-background"><div className="mx-auto max-w-[1200px] px-5 md:px-10 py-10 md:py-16">
    <Link to="/cart" className="inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase font-medium text-muted-foreground hover:text-ink"><ArrowLeft className="h-3.5 w-3.5" />Back to Bag</Link>
    <div className="mt-6 mb-10"><p className="eyebrow text-muted-foreground">No online payment</p><h1 className="font-serif text-4xl md:text-5xl mt-2">Complete your order on WhatsApp</h1><p className="mt-3 text-sm text-muted-foreground">Share your delivery details and we’ll send your item list to our team. They’ll confirm availability, delivery, and payment with you directly.</p></div>
    <form onSubmit={sendToWhatsApp} className="grid lg:grid-cols-[1fr_420px] gap-10 lg:gap-16">
      <section className="space-y-4"><h2 className="font-serif text-2xl">Your details</h2>
        <Field label="Full name"><input required maxLength={120} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} placeholder="Your name" /></Field>
        <Field label="WhatsApp phone number"><input required type="tel" maxLength={30} autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} placeholder="07XX XXX XXX" /></Field>
        <Field label="Delivery address"><input required maxLength={300} autoComplete="street-address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={inputCls} placeholder="Building, street, or pickup point" /></Field>
        <div className="grid sm:grid-cols-2 gap-4"><Field label="Town / city"><input required maxLength={100} autoComplete="address-level2" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className={inputCls} /></Field><Field label="County"><select required value={form.county} onChange={(e) => setForm({ ...form, county: e.target.value })} className={inputCls}>{countyNames.map((county) => <option key={county}>{county}</option>)}</select></Field></div>
        <Field label="Notes (optional)"><textarea maxLength={500} rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={inputCls} placeholder="Preferred delivery time, landmarks, or questions" /></Field>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="btn-luxe w-full mt-3 inline-flex items-center justify-center gap-2"><MessageCircle className="h-5 w-5" />Send order to WhatsApp</button>
        <p className="text-xs text-center text-muted-foreground">WhatsApp opens with your order details pre-filled. You can review and send the message there.</p>
      </section>
      <aside className="h-fit border border-border bg-beige/40 p-6 md:p-8"><h2 className="eyebrow mb-6">Your items</h2><div className="space-y-4 max-h-[360px] overflow-y-auto mb-6">{detailed.map((item) => <div key={`${item.id}-${item.size ?? ""}`} className="flex gap-3"><img src={item.product.image} alt={item.product.name} className="w-14 h-16 object-cover bg-white"/><div className="flex-1 min-w-0 text-xs"><p className="font-medium">{item.product.name}</p>{item.size && <p className="text-muted-foreground">Size {item.size}</p>}<p className="text-muted-foreground">Qty {item.qty}</p></div><p className="text-xs font-medium">{fmtKsh(item.product.price * item.qty)}</p></div>)}</div><dl className="space-y-2 text-sm border-t border-border pt-4"><div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{fmtKsh(subtotal)}</dd></div><div className="flex justify-between"><dt className="text-muted-foreground">Estimated delivery</dt><dd>{shipping === 0 ? "Free" : fmtKsh(shipping)}</dd></div><div className="flex justify-between font-medium text-base border-t border-border pt-3 mt-2"><dt>Estimated total</dt><dd>{fmtKsh(subtotal + shipping)}</dd></div></dl><p className="mt-3 text-xs text-muted-foreground">Delivery estimate to {form.county}: {estimate.range}. Our team confirms final details on WhatsApp.</p></aside>
    </form>
  </div></main><Footer /></>;
}

const inputCls = "w-full h-11 px-3 bg-background border border-border text-sm focus:outline-none focus:border-ink transition-colors";
function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="block"><span className="block text-[0.7rem] tracking-[0.18em] uppercase font-medium text-muted-foreground mb-2">{label}</span>{children}</label>; }
