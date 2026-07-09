import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { DeliveryEstimator } from "@/components/site/DeliveryEstimator";
import { MpesaLogo } from "@/components/site/MpesaBadge";
import { useCart, fmtKsh } from "@/lib/cart";
import { countyNames, getCounty, estimateDelivery } from "@/lib/counties";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
  head: () => ({
    meta: [
      { title: "Checkout — MO Fashions Kenya" },
      { name: "description", content: "Secure checkout with M-Pesa. Nationwide delivery across Kenya." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

const WA_NUMBER = "254700000000"; // placeholder — replace with real MO Fashions WhatsApp
const TILL = "902931";

function CheckoutPage() {
  const { detailed, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [payment, setPayment] = useState<"mpesa" | "cod">("mpesa");
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", county: "Nairobi", notes: "",
  });
  const countyFee = getCounty(form.county).fee;
  const shipping = subtotal >= 5000 ? 0 : countyFee;
  const total = subtotal + shipping;
  const est = estimateDelivery(form.county);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (detailed.length === 0) return;
    setSubmitting(true);
    const orderId = `MO-${Date.now().toString().slice(-6)}`;

    const lines = detailed
      .map((i) => `• ${i.qty} × ${i.product.name}${i.size ? ` (${i.size})` : ""} — ${fmtKsh(i.product.price * i.qty)}`)
      .join("\n");

    const message =
`*New Order — ${orderId}*

*Customer*
${form.firstName} ${form.lastName}
${form.phone}${form.email ? `\n${form.email}` : ""}

*Delivery*
${form.address}
${form.city}, ${form.county}${form.notes ? `\n\nNotes: ${form.notes}` : ""}

*Items*
${lines}

*Subtotal:* ${fmtKsh(subtotal)}
*Shipping:* ${shipping === 0 ? "Free" : fmtKsh(shipping)}
*Total:* ${fmtKsh(total)}

*Payment:* ${payment === "mpesa" ? `M-Pesa Till ${TILL}` : "Cash on Delivery"}`;

    // Persist order for confirmation page
    try {
      localStorage.setItem("mo_last_order", JSON.stringify({
        orderId, form, items: detailed, subtotal, shipping, total, payment, at: Date.now(),
      }));
    } catch {}

    // Open WhatsApp with the pre-filled order
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    clear();
    navigate({ to: "/order/success", search: { id: orderId } });
  };

  if (detailed.length === 0) {
    return (
      <>
        <AnnouncementBar />
        <Header />
        <main className="min-h-[60vh] grid place-items-center px-6 py-24 text-center">
          <div>
            <h1 className="font-serif text-4xl">Your bag is empty</h1>
            <p className="mt-3 text-sm text-muted-foreground">Add pieces before checking out.</p>
            <Link to="/" className="btn-luxe mt-8 inline-flex">Shop the Edit</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="bg-background">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10 py-10 md:py-16">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase font-medium text-muted-foreground hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Bag
          </Link>
          <h1 className="font-serif text-4xl md:text-5xl mt-6 mb-10">Checkout</h1>

          <form onSubmit={onSubmit} className="grid lg:grid-cols-[1fr_420px] gap-10 lg:gap-16">
            <div className="space-y-10">
              <Section title="Contact">
                <Field label="Email address (optional)">
                  <input type="email" value={form.email} onChange={update("email")} className={inputCls} placeholder="you@example.com" />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="First name" required>
                    <input required value={form.firstName} onChange={update("firstName")} className={inputCls} />
                  </Field>
                  <Field label="Last name" required>
                    <input required value={form.lastName} onChange={update("lastName")} className={inputCls} />
                  </Field>
                </div>
                <Field label="Phone (M-Pesa)" required>
                  <input required type="tel" pattern="[0-9+ ]{7,}" value={form.phone} onChange={update("phone")} className={inputCls} placeholder="07XX XXX XXX" />
                </Field>
              </Section>

              <Section title="Delivery">
                <Field label="Street address / building" required>
                  <input required value={form.address} onChange={update("address")} className={inputCls} />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Town / City" required>
                    <input required value={form.city} onChange={update("city")} className={inputCls} />
                  </Field>
                  <Field label="County" required>
                    <select required value={form.county} onChange={update("county")} className={inputCls}>
                      {countyNames.map((c: string) => <option key={c}>{c}</option>)}
                    </select>
                  </Field>
                </div>
                <Field label="Delivery notes (optional)">
                  <textarea rows={3} value={form.notes} onChange={update("notes")} className={inputCls} placeholder="Landmarks, best delivery time…" />
                </Field>
              </Section>

              <Section title="Delivery estimate">
                <DeliveryEstimator county={form.county} subtotal={subtotal} />
              </Section>

              <Section title="Payment">
                <div className="grid gap-3">
                  <PayOption
                    active={payment === "mpesa"}
                    onClick={() => setPayment("mpesa")}
                    title="M-Pesa"
                    desc={`Pay to Till ${TILL} — MO Fashions Kenya. We confirm before dispatch.`}
                    badge="Recommended"
                    logo={<MpesaLogo className="h-9" />}
                  />
                  <PayOption
                    active={payment === "cod"}
                    onClick={() => setPayment("cod")}
                    title="Cash on Delivery"
                    desc="Pay in cash when your order arrives (Nairobi metro only)."
                  />
                </div>
              </Section>
            </div>

            <aside className="lg:sticky lg:top-28 h-fit border border-border bg-beige/40 p-6 md:p-8">
              <h2 className="eyebrow mb-6">Order Summary</h2>
              <div className="space-y-4 max-h-[280px] overflow-y-auto pr-1 mb-6">
                {detailed.map((i) => (
                  <div key={`${i.id}-${i.size ?? ""}`} className="flex gap-3">
                    <div className="relative shrink-0">
                      <img src={i.product.image} alt={i.product.name} className="w-14 h-16 object-cover bg-white" />
                      <span className="absolute -top-2 -right-2 bg-ink text-white text-[0.6rem] rounded-full h-5 w-5 grid place-items-center">
                        {i.qty}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0 text-xs">
                      <p className="font-medium truncate">{i.product.name}</p>
                      {i.size && <p className="text-muted-foreground">Size {i.size}</p>}
                    </div>
                    <p className="text-xs font-medium">{fmtKsh(i.product.price * i.qty)}</p>
                  </div>
                ))}
              </div>
              <dl className="space-y-2 text-sm border-t border-border pt-4">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{fmtKsh(subtotal)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Shipping to {form.county}</dt><dd>{shipping === 0 ? "Free" : fmtKsh(shipping)}</dd></div>
                <div className="flex justify-between font-medium text-base border-t border-border pt-3 mt-2"><dt>Total</dt><dd>{fmtKsh(total)}</dd></div>
              </dl>
              <p className="text-[0.7rem] text-muted-foreground mt-3">
                Estimated arrival to {form.county}: <span className="font-medium text-ink">{est.range}</span>
              </p>
              <button type="submit" disabled={submitting} className="btn-luxe w-full mt-6 disabled:opacity-60">
                {submitting ? "Placing order…" : `Place Order · ${fmtKsh(total)}`}
              </button>
              <p className="mt-4 text-[0.7rem] text-muted-foreground text-center leading-relaxed">
                By placing your order you agree to our Terms.
                We'll confirm your order on WhatsApp.
              </p>
            </aside>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}

const inputCls =
  "w-full h-11 px-3 bg-background border border-border text-sm focus:outline-none focus:border-ink transition-colors";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl mb-5">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[0.7rem] tracking-[0.18em] uppercase font-medium text-muted-foreground mb-2">
        {label}{required && <span className="text-gold"> *</span>}
      </span>
      {children}
    </label>
  );
}

function PayOption({ active, onClick, title, desc, badge, logo }: {
  active: boolean; onClick: () => void; title: string; desc: string; badge?: string; logo?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left border p-4 transition-colors ${
        active ? "border-ink bg-background" : "border-border bg-background/50 hover:border-muted-foreground"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 h-4 w-4 rounded-full border-2 grid place-items-center shrink-0 ${active ? "border-ink" : "border-muted-foreground"}`}>
          {active && <div className="h-2 w-2 rounded-full bg-ink" />}
        </div>
        {logo && <div className="shrink-0">{logo}</div>}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-medium text-sm">{title}</p>
            {badge && <span className="text-[0.6rem] tracking-[0.18em] uppercase bg-gold/20 text-ink px-2 py-0.5">{badge}</span>}
          </div>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{desc}</p>
        </div>
        {active && <Check className="h-4 w-4 text-ink shrink-0" />}
      </div>
    </button>
  );
}
