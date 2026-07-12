import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { X } from "lucide-react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { supabase } from "@/integrations/supabase/client";
import { listOrders, updateOrderStatus } from "@/lib/orders.functions";
import { fmtKsh } from "@/lib/cart";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminPage,
  head: () => ({ meta: [{ title: "Admin — MO Fashions Kenya" }, { name: "robots", content: "noindex" }] }),
});

type OrderItem = { name: string; qty: number; size?: string | null; price: number; id?: string };
type Order = {
  id: string; order_number: string; customer_name: string; customer_phone: string;
  customer_email: string | null; city: string; county: string; address: string;
  total: number; subtotal: number; shipping: number;
  payment_method: string; payment_status: string; fulfillment_status: string;
  mpesa_receipt: string | null; items: OrderItem[];
  created_at: string; notes: string | null;
};

const FULFILL = ["new","confirmed","packed","dispatched","delivered","cancelled"] as const;
const PAYMENT = ["pending","paid","failed","cod_pending","refunded"] as const;
const PAGE_SIZE = 20;

function toCsv(rows: Order[]) {
  const headers = ["order_number","created_at","customer_name","customer_phone","customer_email","address","city","county","items","subtotal","shipping","total","payment_method","payment_status","mpesa_receipt","fulfillment_status","notes"];
  const esc = (v: unknown) => {
    const s = v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [headers.join(",")];
  for (const o of rows) {
    const items = o.items.map((i) => `${i.qty}x ${i.name}${i.size ? ` (${i.size})` : ""}`).join(" | ");
    lines.push([o.order_number,o.created_at,o.customer_name,o.customer_phone,o.customer_email ?? "",o.address,o.city,o.county,items,o.subtotal,o.shipping,o.total,o.payment_method,o.payment_status,o.mpesa_receipt ?? "",o.fulfillment_status,o.notes ?? ""].map(esc).join(","));
  }
  return lines.join("\n");
}

function AdminPage() {
  const nav = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [checking, setChecking] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [payFilter, setPayFilter] = useState<string>("all");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [detail, setDetail] = useState<Order | null>(null);
  const fetchOrders = useServerFn(listOrders);
  const updateFn = useServerFn(updateOrderStatus);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { nav({ to: "/auth" }); return; }
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
      if (!roles?.some((r) => r.role === "admin")) { nav({ to: "/account" }); return; }
      try { setOrders((await fetchOrders()) as unknown as Order[]); } catch {}
      setChecking(false);
    })();
  }, [nav, fetchOrders]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return orders.filter((o) =>
      (filter === "all" || o.fulfillment_status === filter) &&
      (payFilter === "all" || o.payment_status === payFilter) &&
      (!query || o.order_number.toLowerCase().includes(query) || o.customer_name.toLowerCase().includes(query) || o.customer_phone.includes(query) || (o.customer_email ?? "").toLowerCase().includes(query))
    );
  }, [orders, filter, payFilter, q]);

  useEffect(() => { setPage(1); setSelected(new Set()); }, [filter, payFilter, q]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = useMemo(() => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE), [filtered, currentPage]);

  const stats = useMemo(() => {
    const paidOrders = orders.filter((o) => o.payment_status === "paid");
    const revenue = paidOrders.reduce((s, o) => s + o.total, 0);
    const aov = paidOrders.length ? Math.round(revenue / paidOrders.length) : 0;
    const pending = orders.filter((o) => o.fulfillment_status === "new").length;
    return { count: orders.length, revenue, paid: paidOrders.length, aov, pending };
  }, [orders]);

  const topProducts = useMemo(() => {
    const map = new Map<string, { name: string; qty: number; revenue: number }>();
    for (const o of orders) for (const it of o.items) {
      const cur = map.get(it.name) ?? { name: it.name, qty: 0, revenue: 0 };
      cur.qty += it.qty; cur.revenue += it.qty * it.price;
      map.set(it.name, cur);
    }
    return Array.from(map.values()).sort((a, b) => b.qty - a.qty).slice(0, 5);
  }, [orders]);

  async function update(id: string, patch: Partial<{ fulfillment_status: string; payment_status: string }>) {
    await updateFn({ data: { id, ...patch } } as Parameters<typeof updateFn>[0]);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, ...patch } as Order : o)));
    if (detail?.id === id) setDetail((d) => d ? { ...d, ...patch } as Order : d);
  }

  async function bulkUpdate(fulfillment_status: typeof FULFILL[number]) {
    if (selected.size === 0) return;
    if (!confirm(`Update ${selected.size} order(s) to "${fulfillment_status}"?`)) return;
    await Promise.all(Array.from(selected).map((id) => updateFn({ data: { id, fulfillment_status } } as Parameters<typeof updateFn>[0])));
    setOrders((prev) => prev.map((o) => selected.has(o.id) ? { ...o, fulfillment_status } as Order : o));
    setSelected(new Set());
  }

  function exportCsv(scope: "page" | "filtered" | "all" | "selected") {
    const rows = scope === "page" ? pageRows
      : scope === "filtered" ? filtered
      : scope === "selected" ? orders.filter((o) => selected.has(o.id))
      : orders;
    const blob = new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `mo-orders-${scope}-${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  }

  const allOnPageChecked = pageRows.length > 0 && pageRows.every((o) => selected.has(o.id));
  function togglePageAll() {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allOnPageChecked) pageRows.forEach((o) => next.delete(o.id));
      else pageRows.forEach((o) => next.add(o.id));
      return next;
    });
  }

  if (checking) return <div className="min-h-screen grid place-items-center text-sm text-muted-foreground">Loading admin…</div>;

  return (
    <>
      <AnnouncementBar /><Header />
      <main className="bg-background min-h-[80vh]">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-10 md:py-14">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
            <div>
              <p className="eyebrow text-muted-foreground">Dashboard</p>
              <h1 className="font-serif text-4xl mt-2">Orders</h1>
            </div>
            <Link to="/account" className="btn-luxe-outline">← Account</Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
            <Stat label="Orders" value={String(stats.count)} />
            <Stat label="Revenue (paid)" value={fmtKsh(stats.revenue)} />
            <Stat label="Paid" value={String(stats.paid)} />
            <Stat label="Avg. order" value={fmtKsh(stats.aov)} />
            <Stat label="New / to process" value={String(stats.pending)} />
          </div>

          {topProducts.length > 0 && (
            <div className="border border-border p-5 bg-beige/30 mb-8">
              <p className="eyebrow text-muted-foreground mb-3">Top products</p>
              <ol className="grid md:grid-cols-5 gap-3 text-sm">
                {topProducts.map((tp, i) => (
                  <li key={tp.name} className="border border-border bg-background p-3">
                    <p className="text-[0.65rem] tracking-[0.18em] uppercase text-muted-foreground">#{i + 1}</p>
                    <p className="mt-1 font-medium truncate" title={tp.name}>{tp.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{tp.qty} sold · {fmtKsh(tp.revenue)}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order # / name / phone / email"
              className="h-10 px-3 border border-border text-sm bg-background flex-1 min-w-[220px] focus:outline-none focus:border-ink" />
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="h-10 px-3 border border-border bg-background text-sm">
              <option value="all">All fulfillment</option>
              {FULFILL.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
            <select value={payFilter} onChange={(e) => setPayFilter(e.target.value)} className="h-10 px-3 border border-border bg-background text-sm">
              <option value="all">All payments</option>
              {PAYMENT.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => exportCsv("page")} className="h-10 px-3 border border-border bg-background text-xs uppercase tracking-wider hover:border-ink">CSV · Page</button>
              <button type="button" onClick={() => exportCsv("filtered")} className="h-10 px-3 border border-border bg-background text-xs uppercase tracking-wider hover:border-ink">CSV · Filtered</button>
              <button type="button" onClick={() => exportCsv("all")} className="h-10 px-3 border border-ink bg-ink text-white text-xs uppercase tracking-wider">CSV · All</button>
            </div>
          </div>

          {selected.size > 0 && (
            <div className="mb-3 flex flex-wrap items-center gap-2 border border-ink bg-ink/5 px-3 py-2 text-sm">
              <span className="font-medium">{selected.size} selected</span>
              <select onChange={(e) => { if (e.target.value) bulkUpdate(e.target.value as typeof FULFILL[number]); e.target.value = ""; }}
                className="h-8 border border-border bg-background text-xs px-2 ml-2" defaultValue="">
                <option value="">Bulk update status…</option>
                {FULFILL.map((f) => <option key={f} value={f}>Mark as {f}</option>)}
              </select>
              <button type="button" onClick={() => exportCsv("selected")}
                className="h-8 px-3 border border-border bg-background text-xs uppercase tracking-wider hover:border-ink">Export selected</button>
              <button type="button" onClick={() => setSelected(new Set())} className="ml-auto text-xs text-muted-foreground hover:text-ink underline">Clear</button>
            </div>
          )}

          <div className="border border-border overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-beige text-[0.65rem] tracking-[0.16em] uppercase text-muted-foreground">
                <tr>
                  <th className="p-3 w-8"><input type="checkbox" checked={allOnPageChecked} onChange={togglePageAll} aria-label="Select all on page" /></th>
                  <th className="text-left p-3">Order</th><th className="text-left p-3">Customer</th>
                  <th className="text-left p-3">Delivery</th><th className="text-left p-3">Items</th>
                  <th className="text-right p-3">Total</th><th className="text-left p-3">Payment</th>
                  <th className="text-left p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pageRows.map((o) => (
                  <tr key={o.id} className="align-top hover:bg-beige/30">
                    <td className="p-3"><input type="checkbox" checked={selected.has(o.id)}
                      onChange={() => setSelected((prev) => { const n = new Set(prev); n.has(o.id) ? n.delete(o.id) : n.add(o.id); return n; })}
                      aria-label={`Select ${o.order_number}`} /></td>
                    <td className="p-3">
                      <button onClick={() => setDetail(o)} className="font-medium underline-offset-2 hover:underline text-left">{o.order_number}</button>
                      <div className="text-xs text-muted-foreground">{new Date(o.created_at).toLocaleString()}</div>
                    </td>
                    <td className="p-3">
                      <div>{o.customer_name}</div>
                      <div className="text-xs text-muted-foreground">{o.customer_phone}</div>
                      {o.customer_email && <div className="text-xs text-muted-foreground">{o.customer_email}</div>}
                    </td>
                    <td className="p-3 text-xs">
                      {o.address}<br />{o.city}, {o.county}
                      {o.notes && <div className="mt-1 italic text-muted-foreground">"{o.notes}"</div>}
                    </td>
                    <td className="p-3 text-xs">
                      {o.items.map((it, i) => (
                        <div key={i}>{it.qty}× {it.name}{it.size ? ` (${it.size})` : ""}</div>
                      ))}
                    </td>
                    <td className="p-3 text-right font-medium">{fmtKsh(o.total)}</td>
                    <td className="p-3">
                      <div className="text-xs uppercase tracking-wide">{o.payment_method}</div>
                      <select value={o.payment_status} onChange={(e) => update(o.id, { payment_status: e.target.value })}
                        className="mt-1 h-8 text-xs border border-border bg-background px-1">
                        {PAYMENT.map((p) => <option key={p} value={p}>{p}</option>)}
                      </select>
                      {o.mpesa_receipt && <div className="text-[0.65rem] text-muted-foreground mt-1">{o.mpesa_receipt}</div>}
                    </td>
                    <td className="p-3">
                      <select value={o.fulfillment_status} onChange={(e) => update(o.id, { fulfillment_status: e.target.value })}
                        className="h-8 text-xs border border-border bg-background px-1">
                        {FULFILL.map((f) => <option key={f} value={f}>{f}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} className="p-10 text-center text-sm text-muted-foreground">No orders match.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          {filtered.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 mt-4 text-xs text-muted-foreground">
              <div>
                Showing <span className="text-ink font-medium">{(currentPage - 1) * PAGE_SIZE + 1}</span>–
                <span className="text-ink font-medium">{Math.min(currentPage * PAGE_SIZE, filtered.length)}</span> of{" "}
                <span className="text-ink font-medium">{filtered.length}</span>
              </div>
              <div className="flex items-center gap-1">
                <button disabled={currentPage <= 1} onClick={() => setPage(1)} className="h-8 px-2 border border-border disabled:opacity-40 hover:border-ink">« First</button>
                <button disabled={currentPage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="h-8 px-2 border border-border disabled:opacity-40 hover:border-ink">‹ Prev</button>
                <span className="px-2 text-ink">Page {currentPage} / {totalPages}</span>
                <button disabled={currentPage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="h-8 px-2 border border-border disabled:opacity-40 hover:border-ink">Next ›</button>
                <button disabled={currentPage >= totalPages} onClick={() => setPage(totalPages)} className="h-8 px-2 border border-border disabled:opacity-40 hover:border-ink">Last »</button>
              </div>
            </div>
          )}
        </div>
      </main>

      {detail && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-end md:justify-center bg-black/50" onClick={() => setDetail(null)}>
          <div className="bg-background w-full md:max-w-2xl md:mx-4 max-h-[90dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-background border-b border-border px-6 py-4 flex items-center justify-between">
              <div>
                <p className="eyebrow text-muted-foreground">Order</p>
                <h2 className="font-serif text-2xl mt-1">{detail.order_number}</h2>
              </div>
              <button aria-label="Close" onClick={() => setDetail(null)} className="p-2 hover:bg-beige"><X className="h-5 w-5" /></button>
            </div>
            <div className="p-6 space-y-6 text-sm">
              <p className="text-xs text-muted-foreground">Placed {new Date(detail.created_at).toLocaleString()}</p>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="eyebrow mb-1">Customer</p>
                  <p>{detail.customer_name}</p>
                  <p className="text-muted-foreground">{detail.customer_phone}</p>
                  {detail.customer_email && <p className="text-muted-foreground">{detail.customer_email}</p>}
                </div>
                <div>
                  <p className="eyebrow mb-1">Deliver to</p>
                  <p>{detail.address}</p>
                  <p className="text-muted-foreground">{detail.city}, {detail.county}</p>
                </div>
              </div>

              <div>
                <p className="eyebrow mb-2">Items</p>
                <div className="border border-border divide-y divide-border">
                  {detail.items.map((it, i) => (
                    <div key={i} className="flex justify-between p-3">
                      <div>{it.qty}× {it.name}{it.size ? ` (${it.size})` : ""}</div>
                      <div>{fmtKsh(it.price * it.qty)}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-border p-4 bg-beige/30 space-y-1">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{fmtKsh(detail.subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{detail.shipping ? fmtKsh(detail.shipping) : "Free"}</span></div>
                <div className="flex justify-between font-medium text-base pt-2 border-t border-border"><span>Total</span><span>{fmtKsh(detail.total)}</span></div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="eyebrow mb-2">Payment</p>
                  <p className="text-xs uppercase tracking-wide mb-1">{detail.payment_method}</p>
                  <select value={detail.payment_status} onChange={(e) => update(detail.id, { payment_status: e.target.value })}
                    className="w-full h-10 text-sm border border-border bg-background px-2">
                    {PAYMENT.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                  {detail.mpesa_receipt && <p className="text-xs text-muted-foreground mt-2">Receipt: {detail.mpesa_receipt}</p>}
                </div>
                <div>
                  <p className="eyebrow mb-2">Fulfillment</p>
                  <select value={detail.fulfillment_status} onChange={(e) => update(detail.id, { fulfillment_status: e.target.value })}
                    className="w-full h-10 text-sm border border-border bg-background px-2">
                    {FULFILL.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              </div>

              {detail.notes && (
                <div>
                  <p className="eyebrow mb-1">Customer notes</p>
                  <p className="italic text-muted-foreground">"{detail.notes}"</p>
                </div>
              )}

              <a href={`https://wa.me/${detail.customer_phone.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer"
                className="btn-luxe-outline w-full inline-flex justify-center">WhatsApp customer</a>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-border p-4 bg-beige/30">
      <div className="eyebrow text-muted-foreground">{label}</div>
      <div className="mt-2 font-serif text-2xl">{value}</div>
    </div>
  );
}
