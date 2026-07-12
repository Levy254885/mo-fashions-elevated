import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Search, PackageCheck, Clock } from "lucide-react";
import { useState } from "react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { lookupOrder } from "@/lib/orders.functions";
import { fmtKsh } from "@/lib/cart";

export const Route = createFileRoute("/track")({
  ssr: false,
  component: TrackPage,
  head: () => ({
    meta: [
      { title: "Track Your Order — MO Fashions Kenya" },
      { name: "description", content: "Track your MO Fashions Kenya order status — payment, packing, dispatch and delivery updates in real time." },
      { property: "og:title", content: "Track Your Order — MO Fashions Kenya" },
      { property: "og:url", content: "/track" },
    ],
    links: [{ rel: "canonical", href: "/track" }],
  }),
});

type OrderView = {
  order_number: string;
  customer_name: string;
  fulfillment_status: string;
  payment_status: string;
  payment_method: string;
  total: number;
  city: string;
  county: string;
  created_at: string;
  mpesa_receipt: string | null;
  items: Array<{ name: string; qty: number; size?: string | null; price: number }>;
};

const STEPS = [
  { key: "new", label: "Received" },
  { key: "confirmed", label: "Confirmed" },
  { key: "packed", label: "Packed" },
  { key: "dispatched", label: "Dispatched" },
  { key: "delivered", label: "Delivered" },
];

function TrackPage() {
  const [orderNo, setOrderNo] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<OrderView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const lookup = useServerFn(lookupOrder);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null); setOrder(null); setLoading(true);
    try {
      const res = await lookup({ data: { order_number: orderNo.trim(), phone_last4: phone.trim().slice(-4) } });
      if (!res) setError("No order found. Check your order number and the last 4 digits of your phone.");
      else setOrder(res as OrderView);
    } catch (err) {
      setError((err as Error).message || "Something went wrong.");
    } finally { setLoading(false); }
  }

  const step = order ? Math.max(0, STEPS.findIndex((s) => s.key === order.fulfillment_status)) : -1;
  const cancelled = order?.fulfillment_status === "cancelled";

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="bg-background min-h-[70vh]">
        <div className="mx-auto max-w-2xl px-5 md:px-8 py-14 md:py-20">
          <div className="text-center">
            <p className="eyebrow text-muted-foreground">Order tracking</p>
            <h1 className="font-serif text-4xl md:text-5xl mt-3">Where's my order?</h1>
            <p className="mt-3 text-sm text-muted-foreground">Enter your order number and the last 4 digits of the phone used at checkout.</p>
          </div>

          <form onSubmit={onSubmit} className="mt-10 border border-border p-6 md:p-8 bg-beige/40 space-y-4">
            <div>
              <label className="eyebrow block mb-2">Order number</label>
              <input value={orderNo} onChange={(e) => setOrderNo(e.target.value)} required
                placeholder="MO-12345678"
                className="w-full h-11 px-3 bg-background border border-border text-sm focus:outline-none focus:border-ink" />
            </div>
            <div>
              <label className="eyebrow block mb-2">Last 4 digits of phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} required inputMode="numeric" pattern="[0-9]{4}" maxLength={4}
                placeholder="4398"
                className="w-full h-11 px-3 bg-background border border-border text-sm focus:outline-none focus:border-ink" />
            </div>
            <button type="submit" disabled={loading} className="btn-luxe w-full inline-flex items-center justify-center gap-2 disabled:opacity-60">
              <Search className="h-4 w-4" /> {loading ? "Looking up…" : "Track order"}
            </button>
            {error && <p className="text-sm text-destructive text-center">{error}</p>}
          </form>

          {order && (
            <section className="mt-8 border border-border p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="eyebrow text-muted-foreground">Order</p>
                  <p className="font-serif text-2xl">{order.order_number}</p>
                  <p className="text-xs text-muted-foreground mt-1">Placed {new Date(order.created_at).toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="eyebrow text-muted-foreground">Total</p>
                  <p className="font-serif text-2xl">{fmtKsh(order.total)}</p>
                  <p className="text-xs mt-1">
                    Payment: <span className="uppercase tracking-wider">{order.payment_status}</span>
                    {order.mpesa_receipt && <> · <span className="text-muted-foreground">{order.mpesa_receipt}</span></>}
                  </p>
                </div>
              </div>

              {cancelled ? (
                <div className="mt-8 border border-destructive/40 bg-destructive/5 p-5 text-center">
                  <p className="eyebrow text-destructive">Cancelled</p>
                  <p className="mt-2 text-sm">This order has been cancelled. Please WhatsApp us if this is unexpected.</p>
                </div>
              ) : (
                <div className="mt-8">
                  <div className="grid grid-cols-5 gap-2">
                    {STEPS.map((s, i) => {
                      const active = i <= step;
                      return (
                        <div key={s.key} className="flex flex-col items-center text-center">
                          <div className={`h-9 w-9 grid place-items-center border-2 rounded-full ${active ? "bg-ink text-white border-ink" : "border-border text-muted-foreground"}`}>
                            {active ? <PackageCheck className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                          </div>
                          <p className={`mt-2 text-[0.6rem] tracking-[0.14em] uppercase ${active ? "text-ink font-medium" : "text-muted-foreground"}`}>{s.label}</p>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3 h-1 bg-border relative overflow-hidden">
                    <div className="h-full bg-ink transition-all duration-500" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
                  </div>
                </div>
              )}

              <div className="mt-8 grid md:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="eyebrow mb-2">Deliver to</p>
                  <p>{order.customer_name}</p>
                  <p className="text-muted-foreground">{order.city}, {order.county}</p>
                </div>
                <div>
                  <p className="eyebrow mb-2">Items</p>
                  <ul className="space-y-1">
                    {order.items.map((i, n) => (
                      <li key={n} className="flex justify-between gap-2 text-muted-foreground">
                        <span>{i.qty}× {i.name}{i.size ? ` (${i.size})` : ""}</span>
                        <span>{fmtKsh(i.price * i.qty)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-8 text-center text-xs text-muted-foreground">
                Questions? <a href="https://wa.me/254725774398" target="_blank" rel="noreferrer" className="underline">WhatsApp us</a> with your order number.
              </p>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
