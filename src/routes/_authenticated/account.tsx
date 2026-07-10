import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { supabase } from "@/integrations/supabase/client";
import { fmtKsh } from "@/lib/cart";

export const Route = createFileRoute("/_authenticated/account")({
  component: AccountPage,
  head: () => ({ meta: [{ title: "My Account — MO Fashions Kenya" }, { name: "robots", content: "noindex" }] }),
});

type Order = {
  id: string; order_number: string; total: number;
  payment_status: string; fulfillment_status: string; created_at: string;
};

function AccountPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setEmail(user.email ?? "");
      const { data: r } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
      setIsAdmin(!!r?.some((x) => x.role === "admin"));
      const { data: o } = await supabase.from("orders").select("id, order_number, total, payment_status, fulfillment_status, created_at").order("created_at", { ascending: false });
      setOrders(o ?? []);
    })();
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    nav({ to: "/", replace: true });
  }

  return (
    <>
      <AnnouncementBar /><Header />
      <main className="bg-background min-h-[70vh]">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10 py-12 md:py-16">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="eyebrow text-muted-foreground">Account</p>
              <h1 className="font-serif text-4xl mt-2">Welcome back</h1>
              <p className="text-sm text-muted-foreground mt-1">{email}</p>
            </div>
            <div className="flex gap-2">
              {isAdmin && <Link to="/admin" className="btn-luxe-outline">Admin</Link>}
              <button onClick={signOut} className="btn-luxe-outline">Sign out</button>
            </div>
          </div>

          <section>
            <h2 className="font-serif text-2xl mb-5">Your orders</h2>
            {orders.length === 0 ? (
              <div className="border border-border p-12 text-center text-sm text-muted-foreground">
                No orders yet. <Link to="/shop" className="underline text-ink">Start shopping</Link>.
              </div>
            ) : (
              <div className="border border-border divide-y divide-border">
                {orders.map((o) => (
                  <div key={o.id} className="grid grid-cols-2 md:grid-cols-5 gap-3 p-4 text-sm items-center">
                    <div className="font-medium">{o.order_number}</div>
                    <div className="text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</div>
                    <div><Badge>{o.fulfillment_status}</Badge></div>
                    <div><Badge tone={o.payment_status === "paid" ? "ok" : "warn"}>{o.payment_status}</Badge></div>
                    <div className="text-right font-medium">{fmtKsh(o.total)}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "ok" | "warn" | "neutral" }) {
  const cls = tone === "ok" ? "bg-green-100 text-green-800" : tone === "warn" ? "bg-amber-100 text-amber-800" : "bg-muted text-ink";
  return <span className={`text-[0.65rem] tracking-[0.16em] uppercase px-2 py-1 ${cls}`}>{children}</span>;
}
