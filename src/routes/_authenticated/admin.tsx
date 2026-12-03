import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { signOut } from "firebase/auth";
import { ArrowDownUp, ExternalLink, ImagePlus, LogOut, Package, Search, ShoppingBag, Trash2 } from "lucide-react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { getFirebaseAuth } from "@/integrations/firebase/client";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { deleteAdminProduct, listAdminProducts, listOrders, saveAdminProduct, updateOrderStatus } from "@/lib/orders.functions";
import { fmtKsh } from "@/lib/cart";

export const Route = createFileRoute("/_authenticated/admin")({ component: AdminPage, head: () => ({ meta: [{ title: "Admin — MO Fashions Kenya" }, { name: "robots", content: "noindex" }] }) });

type Product = { id: string; name: string; price: number; category: string; image: string; short: string; description: string; sizes: string[]; active: boolean };
type Order = { id: string; order_number: string; customer_name: string; customer_phone: string; customer_email?: string | null; total: number; payment_status: string; fulfillment_status: string; created_at: string; items: Array<{ name: string; qty: number }> };
const fulfillmentOptions = ["new", "confirmed", "packed", "dispatched", "delivered", "cancelled"] as const;

function AdminPage() {
  const nav = useNavigate();
  const listOrdersFn = useServerFn(listOrders);
  const listProductsFn = useServerFn(listAdminProducts);
  const saveProductFn = useServerFn(saveAdminProduct);
  const deleteProductFn = useServerFn(deleteAdminProduct);
  const updateOrderFn = useServerFn(updateOrderStatus);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [tab, setTab] = useState<"overview" | "products" | "orders">("overview");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [form, setForm] = useState<Product>({ id: "", name: "", price: 0, category: "Shapewear", image: "", short: "", description: "", sizes: ["S", "M", "L", "XL"], active: true });

  async function refresh() {
    setLoading(true); setError("");
    try {
      const [nextOrders, nextProducts] = await Promise.all([listOrdersFn(), listProductsFn()]);
      setOrders(nextOrders as unknown as Order[]); setProducts(nextProducts as unknown as Product[]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not load dashboard.";
      if (/forbidden|unauthorized/i.test(message)) nav({ to: "/account", replace: true });
      else setError(message);
    } finally { setLoading(false); }
  }
  useEffect(() => { setAdminEmail(getFirebaseAuth().currentUser?.email ?? ""); void refresh(); }, []);

  const filteredOrders = useMemo(() => orders.filter((order) => `${order.order_number} ${order.customer_name} ${order.customer_phone}`.toLowerCase().includes(query.toLowerCase())), [orders, query]);
  const revenue = orders.filter((order) => order.payment_status === "paid").reduce((sum, order) => sum + (order.total || 0), 0);

  async function saveProduct(event: FormEvent) {
    event.preventDefault();
    const id = form.id || form.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    try {
      await saveProductFn({ data: { ...form, id } } as Parameters<typeof saveProductFn>[0]);
      setForm({ id: "", name: "", price: 0, category: "Shapewear", image: "", short: "", description: "", sizes: ["S", "M", "L", "XL"], active: true });
      await refresh();
    } catch (err) { setError(err instanceof Error ? err.message : "Product could not be saved."); }
  }

  async function chooseImage(file?: File) {
    if (!file) return;
    setUploading(true);
    try { const result = await uploadToCloudinary(file); setForm((value) => ({ ...value, image: result.secure_url })); }
    catch (err) { setError(err instanceof Error ? err.message : "Image upload failed."); }
    finally { setUploading(false); }
  }

  async function removeProduct(id: string) {
    if (!window.confirm("Delete this product?")) return;
    await deleteProductFn({ data: { id } }); await refresh();
  }

  async function changeStatus(order: Order, fulfillment_status: string) {
    await updateOrderFn({ data: { id: order.id, fulfillment_status } } as Parameters<typeof updateOrderFn>[0]);
    setOrders((current) => current.map((item) => item.id === order.id ? { ...item, fulfillment_status } : item));
  }

  if (loading) return <div className="min-h-screen grid place-items-center text-sm text-muted-foreground">Loading admin dashboard…</div>;

  return <><AnnouncementBar /><Header /><main className="min-h-[80vh] bg-background"><div className="mx-auto max-w-[1400px] px-5 md:px-10 py-10 md:py-14">
    <div className="flex flex-wrap items-end justify-between gap-4 mb-8"><div><p className="eyebrow text-muted-foreground">MO Fashions · Admin</p><h1 className="font-serif text-4xl mt-2">Store dashboard</h1><p className="text-sm text-muted-foreground mt-2">Signed in as {adminEmail}</p></div><div className="flex gap-2"><Link to="/" className="btn-luxe-outline inline-flex items-center gap-2"><ExternalLink className="h-4 w-4"/>View store</Link><button className="btn-luxe-outline inline-flex items-center gap-2" onClick={async () => { await signOut(getFirebaseAuth()); nav({ to: "/" }); }}><LogOut className="h-4 w-4"/>Sign out</button></div></div>
    <div className="flex gap-2 border-b border-border mb-6">{([["overview", "Overview"], ["products", "Products"], ["orders", "Orders"]] as const).map(([key, label]) => <button key={key} onClick={() => setTab(key)} className={`px-4 py-3 text-sm ${tab === key ? "border-b-2 border-ink font-medium" : "text-muted-foreground"}`}>{label}</button>)}</div>
    {error && <p role="alert" className="mb-5 border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {tab === "overview" && <><div className="grid grid-cols-1 sm:grid-cols-3 gap-4"><Stat label="Orders" value={String(orders.length)} icon={<ShoppingBag/>}/><Stat label="Products" value={String(products.length)} icon={<Package/>}/><Stat label="Paid revenue" value={fmtKsh(revenue)} icon={<ArrowDownUp/>}/></div><div className="mt-8 border border-border p-5"><h2 className="font-serif text-2xl mb-4">Latest orders</h2>{orders.slice(0, 5).map((order) => <div key={order.id} className="flex flex-wrap justify-between gap-2 border-t border-border py-3 text-sm"><span>{order.order_number} · {order.customer_name}</span><span>{fmtKsh(order.total)} · {order.fulfillment_status}</span></div>)}{orders.length === 0 && <p className="text-sm text-muted-foreground">Orders placed through checkout will appear here.</p>}</div></>}
    {tab === "products" && <div className="grid lg:grid-cols-[minmax(0,1fr)_380px] gap-8"><section className="border border-border overflow-x-auto"><table className="w-full text-sm"><thead className="bg-beige text-left uppercase tracking-wider text-xs"><tr><th className="p-3">Product</th><th className="p-3">Category</th><th className="p-3">Price</th><th className="p-3">Status</th><th className="p-3"></th></tr></thead><tbody className="divide-y divide-border">{products.map((product) => <tr key={product.id}><td className="p-3"><div className="flex items-center gap-3">{product.image && <img src={product.image} alt="" className="h-12 w-10 object-cover"/>}<span>{product.name}</span></div></td><td className="p-3">{product.category}</td><td className="p-3">{fmtKsh(product.price)}</td><td className="p-3">{product.active ? "Active" : "Draft"}</td><td className="p-3"><button aria-label={`Delete ${product.name}`} onClick={() => void removeProduct(product.id)} className="text-red-700"><Trash2 className="h-4 w-4"/></button></td></tr>)}{products.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">No products in Firestore yet.</td></tr>}</tbody></table></section>
      <form onSubmit={saveProduct} className="border border-border p-5 space-y-3"><h2 className="font-serif text-2xl">Add product</h2><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Product name" className={inputCls}/><input required type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} placeholder="Price (KSh)" className={inputCls}/><input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Category" className={inputCls}/><textarea required value={form.short} onChange={(e) => setForm({ ...form, short: e.target.value })} placeholder="Short description" className={inputCls}/><textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" className={inputCls}/><label className="flex cursor-pointer items-center justify-center gap-2 border border-dashed border-border p-4 text-sm"><ImagePlus className="h-4 w-4"/>{uploading ? "Uploading…" : "Choose product image"}<input type="file" accept="image/*" className="sr-only" onChange={(e) => void chooseImage(e.target.files?.[0])}/></label>{form.image && <img src={form.image} alt="Product preview" className="h-32 w-full object-cover"/>}<button disabled={uploading || !form.image} className="btn-luxe w-full disabled:opacity-50">Save product</button></form></div>}
    {tab === "orders" && <><div className="relative mb-4 max-w-md"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search order, name, or phone" className={`${inputCls} pl-10`}/></div><div className="border border-border overflow-x-auto"><table className="w-full text-sm"><thead className="bg-beige text-left uppercase tracking-wider text-xs"><tr><th className="p-3">Order</th><th className="p-3">Customer</th><th className="p-3">Items</th><th className="p-3">Total</th><th className="p-3">Payment</th><th className="p-3">Fulfillment</th></tr></thead><tbody className="divide-y divide-border">{filteredOrders.map((order) => <tr key={order.id}><td className="p-3">{order.order_number}<div className="text-xs text-muted-foreground">{order.created_at ? new Date(order.created_at).toLocaleDateString() : ""}</div></td><td className="p-3">{order.customer_name}<div className="text-xs text-muted-foreground">{order.customer_phone}</div></td><td className="p-3">{(order.items ?? []).map((item, index) => <div key={index}>{item.qty}× {item.name}</div>)}</td><td className="p-3">{fmtKsh(order.total)}</td><td className="p-3">{order.payment_status}</td><td className="p-3"><select value={order.fulfillment_status} onChange={(e) => void changeStatus(order, e.target.value)} className="h-9 border border-border bg-background px-2">{fulfillmentOptions.map((option) => <option key={option}>{option}</option>)}</select></td></tr>)}{filteredOrders.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No matching orders.</td></tr>}</tbody></table></div></>}
  </div></main><Footer/></>;
}

const inputCls = "w-full border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-ink";
function Stat({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) { return <div className="border border-border bg-beige/30 p-5"><div className="flex items-center justify-between text-muted-foreground">{label}<span className="h-5 w-5">{icon}</span></div><div className="mt-3 font-serif text-3xl">{value}</div></div>; }
