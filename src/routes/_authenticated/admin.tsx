import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { signOut } from "firebase/auth";
import { Analytics, type Order, type Traffic } from "@/components/admin/Analytics";
import { ProductsPanel } from "@/components/admin/ProductsPanel";
import { SitePanel } from "@/components/admin/SitePanel";
import { inputCls } from "@/components/admin/ui";
import { getFirebaseAuth } from "@/integrations/firebase/client";
import { listAdminProducts, listOrders, updateOrderStatus } from "@/lib/orders.functions";
import { getTraffic } from "@/lib/store.functions";
import type { Product } from "@/lib/products";
import { fmtKsh } from "@/lib/cart";

export const Route = createFileRoute("/_authenticated/admin")({ component: AdminPage, head: () => ({ meta: [{ title: "Admin — MO Fashions Kenya" }, { name: "robots", content: "noindex" }] }) });

const fulfillment = ["new", "confirmed", "packed", "dispatched", "delivered", "cancelled"] as const;
const payment = ["pending", "paid", "failed", "cod_pending", "refunded"] as const;
const tabs = ["Analytics", "Products", "Orders", "Website"] as const;

function AdminPage() {
  const nav = useNavigate();
  const ordersFn = useServerFn(listOrders);
  const productsFn = useServerFn(listAdminProducts);
  const trafficFn = useServerFn(getTraffic);
  const updateFn = useServerFn(updateOrderStatus);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [traffic, setTraffic] = useState<Traffic[]>([]);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Analytics");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function refresh() {
    setError("");
    try {
      const [o, p, t] = await Promise.all([ordersFn(), productsFn(), trafficFn()]);
      setOrders(o as unknown as Order[]); setProducts(p as unknown as Product[]); setTraffic(t);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not load dashboard.";
      if (/forbidden|unauthorized/i.test(message)) nav({ to: "/account", replace: true });
      else setError(message);
    } finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, []);

  async function change(order: Order, patch: { fulfillment_status?: string; payment_status?: string }) {
    try {
      await updateFn({ data: { id: order.id, ...patch } as never });
      setOrders((all) => all.map((o) => (o.id === order.id ? { ...o, ...patch } : o)));
    } catch (err) { setError(err instanceof Error ? err.message : "Could not update the order."); }
  }

  if (loading) return <div className="min-h-screen grid place-items-center text-sm text-muted-foreground">Loading admin dashboard…</div>;
  const filtered = orders.filter((o) => `${o.order_number} ${o.customer_name} ${o.customer_phone}`.toLowerCase().includes(query.toLowerCase()));

  return <main className="min-h-screen bg-background"><div className="mx-auto max-w-[1400px] px-4 md:px-10 py-6">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6"><h1 className="font-serif text-3xl">Store dashboard</h1><div className="flex gap-2"><button className="btn-luxe-outline" onClick={() => void refresh()}>Refresh</button><Link to="/" className="btn-luxe-outline">View store</Link><button className="btn-luxe-outline" onClick={async () => { await signOut(getFirebaseAuth()); nav({ to: "/" }); }}>Sign out</button></div></div>
    <div className="flex gap-1 border-b border-border mb-6 overflow-x-auto">{tabs.map((t) => <button key={t} onClick={() => setTab(t)} className={`px-4 py-3 text-sm ${tab === t ? "border-b-2 border-ink font-medium" : "text-muted-foreground"}`}>{t}</button>)}</div>
    {error && <p role="alert" className="mb-5 border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {tab === "Analytics" && <Analytics orders={orders} products={products} traffic={traffic} />}
    {tab === "Products" && <ProductsPanel products={products} reload={refresh} />}
    {tab === "Website" && <SitePanel products={products.filter((p) => p.active)} />}
    {tab === "Orders" && <div className="space-y-3"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search order, name or phone" className={`${inputCls} max-w-md`} />
      {filtered.map((o) => <div key={o.id} className="border border-border p-4 text-sm grid md:grid-cols-[1fr_1fr_auto] gap-3"><div><p className="font-medium">{o.order_number}</p><p>{o.customer_name} · {o.customer_phone}</p><p className="text-muted-foreground">{[o.address, o.city, o.county].filter(Boolean).join(", ")}</p>{o.notes && <p className="text-muted-foreground">Note: {o.notes}</p>}</div><div>{(o.items ?? []).map((i, n) => <p key={n}>{i.qty}× {i.name}{i.size ? ` (${i.size})` : ""}</p>)}<p className="font-medium mt-1">{fmtKsh(o.total)}</p></div><div className="space-y-2"><select aria-label="Fulfillment" value={o.fulfillment_status} onChange={(e) => void change(o, { fulfillment_status: e.target.value })} className={inputCls}>{fulfillment.map((x) => <option key={x}>{x}</option>)}</select><select aria-label="Payment" value={o.payment_status} onChange={(e) => void change(o, { payment_status: e.target.value })} className={inputCls}>{payment.map((x) => <option key={x}>{x}</option>)}</select></div></div>)}
      {!filtered.length && <p className="text-sm text-muted-foreground">No orders yet.</p>}</div>}
  </div></main>;
}
