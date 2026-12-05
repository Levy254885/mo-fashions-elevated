import type { ReactNode } from "react";
import { fmtKsh } from "@/lib/cart";
import type { Product } from "@/lib/products";

export type Order = { id: string; order_number: string; customer_name: string; customer_phone: string; county?: string; address?: string; city?: string; notes?: string | null; total: number; payment_status: string; fulfillment_status: string; created_at: string; items: Array<{ id?: string; name: string; qty: number; price: number; size?: string | null }> };
export type Traffic = { date: string; views: number; products: Record<string, number> };

const day = (t: number) => new Date(t + 3 * 3600_000).toISOString().slice(0, 10);
const tally = (rows: Array<[string, number]>) => Object.entries(rows.reduce<Record<string, number>>((a, [k, n]) => ({ ...a, [k]: (a[k] ?? 0) + n }), {})).sort((a, b) => b[1] - a[1]).slice(0, 8);

export function Analytics({ orders, products, traffic }: { orders: Order[]; products: Product[]; traffic: Traffic[] }) {
  const days = Array.from({ length: 14 }, (_, i) => day(Date.now() - (13 - i) * 86_400_000));
  const since = day(Date.now() - 29 * 86_400_000);
  const recent = orders.filter((o) => o.created_at && day(Date.parse(o.created_at)) >= since && o.fulfillment_status !== "cancelled");
  const paid = recent.filter((o) => o.payment_status === "paid");
  const value = recent.reduce((s, o) => s + (o.total || 0), 0);
  const views = traffic.filter((t) => t.date >= since).reduce((s, t) => s + t.views, 0);
  const name = (id: string) => products.find((p) => p.id === id)?.name ?? id;
  const stats = [["Page views", String(views)], ["Order requests", String(recent.length)], ["Requested value", fmtKsh(value)], ["Paid revenue", fmtKsh(paid.reduce((s, o) => s + (o.total || 0), 0))], ["Average order", fmtKsh(recent.length ? Math.round(value / recent.length) : 0)], ["Live products", String(products.filter((p) => p.active).length)]];
  const low = products.filter((p) => p.stock != null && p.stock <= 3);

  return <div className="space-y-6">
    <p className="text-sm text-muted-foreground">Last 30 days. Cancelled orders are excluded.</p>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{stats.map(([l, v]) => <div key={l} className="border border-border bg-beige/30 p-4"><p className="text-xs text-muted-foreground">{l}</p><p className="mt-2 font-serif text-2xl">{v}</p></div>)}</div>
    <div className="grid md:grid-cols-2 gap-4">
      <Bars title="Page views, 14 days" data={days.map((d) => [d, traffic.find((t) => t.date === d)?.views ?? 0])} />
      <Bars title="Orders, 14 days" data={days.map((d) => [d, recent.filter((o) => day(Date.parse(o.created_at)) === d).length])} />
      <List title="Most ordered products" rows={tally(recent.flatMap((o) => (o.items ?? []).map((i): [string, number] => [i.name, i.qty])))} />
      <List title="Most viewed products" rows={tally(traffic.flatMap((t) => Object.entries(t.products).map(([id, n]): [string, number] => [name(id), n])))} />
      <List title="Orders by county" rows={tally(recent.map((o): [string, number] => [o.county || "Unknown", 1]))} />
      <List title="Orders by status" rows={tally(recent.map((o): [string, number] => [o.fulfillment_status, 1]))} />
      <List title="Low stock (3 or fewer)" rows={low.map((p): [string, number] => [p.name, p.stock ?? 0])} />
    </div>
  </div>;
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return <section className="border border-border p-4"><h2 className="font-serif text-xl mb-3">{title}</h2>{children}</section>;
}
function Bars({ title, data }: { title: string; data: Array<[string, number]> }) {
  const max = Math.max(1, ...data.map((d) => d[1]));
  return <Card title={title}><div className="flex items-end gap-1 h-32">{data.map(([d, n]) => <div key={d} title={`${d}: ${n}`} className="flex-1 h-full flex items-end"><div className="w-full bg-ink" style={{ height: `${(n / max) * 100}%` }} /></div>)}</div><div className="flex justify-between text-xs text-muted-foreground mt-1"><span>{data[0][0].slice(5)}</span><span>Peak {Math.max(...data.map((d) => d[1]))}</span><span>{data[data.length - 1][0].slice(5)}</span></div></Card>;
}
function List({ title, rows }: { title: string; rows: Array<[string, number]> }) {
  return <Card title={title}>{rows.length ? rows.map(([k, n]) => <div key={k} className="flex justify-between gap-3 border-t border-border py-2 text-sm"><span className="truncate">{k}</span><span>{n}</span></div>) : <p className="text-sm text-muted-foreground">Nothing yet.</p>}</Card>;
}
