import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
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

type Order = {
  id: string; order_number: string; customer_name: string; customer_phone: string;
  customer_email: string | null; city: string; county: string; address: string;
  total: number; subtotal: number; shipping: number;
  payment_method: string; payment_status: string; fulfillment_status: string;
  mpesa_receipt: string | null; items: Array<{ name: string; qty: number; size?: string | null; price: number }>;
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

  useEffect(() => { setPage(1); }, [filter, payFilter, q]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = useMemo(() => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE), [filtered, currentPage]);

  const stats = useMemo(() => {
    const total = orders.reduce((s, o) => s + o.total, 0);
    const paid = orders.filter((o) => o.payment_status === "paid").length;
    const pending = orders.filter((o) => o.fulfillment_status === "new").length;
    return { count: orders.length, total, paid, pending };
  }, [orders]);

  async function update(id: string, patch: Partial<{ fulfillment_status: string; payment_status: string }>) {
    await updateFn({ data: { id, ...patch } } as Parameters<typeof updateFn>[0]);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, ...patch } as Order : o)));
  }

  function exportCsv(scope: "page" | "filtered" | "all") {
    const rows = scope === "page" ? pageRows : scope === "filtered" ? filtered : orders;
    const blob = new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `mo-orders-${scope}-${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            <Stat label="Orders" value={String(stats.count)} />
            <Stat label="Revenue" value={fmtKsh(stats.total)} />
            <Stat label="Paid" value={String(stats.paid)} />
            <Stat label="New / to process" value={String(stats.pending)} />
          </div>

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

          <div className="border border-border overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-beige text-[0.65rem] tracking-[0.16em] uppercase text-muted-foreground">
                <tr>
                  <th className="text-left p-3">Order</th><th className="text-left p-3">Customer</th>
                  <th className="text-left p-3">Delivery</th><th className="text-left p-3">Items</th>
                  <th className="text-right p-3">Total</th><th className="text-left p-3">Payment</th>
                  <th className="text-left p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pageRows.map((o) => (
                  <tr key={o.id} className="align-top">
                    <td className="p-3">
                      <div className="font-medium">{o.order_number}</div>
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
                  <tr><td colSpan={7} className="p-10 text-center text-sm text-muted-foreground">No orders match.</td></tr>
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
