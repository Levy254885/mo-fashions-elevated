import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { FieldValue } from "firebase-admin/firestore";
import { requireFirebaseAuth } from "@/integrations/firebase/auth-middleware";
import { getFirebaseAdmin } from "@/integrations/firebase/client.server";
import { loadCatalog, toProduct } from "./catalog.server";

const itemSchema = z.object({ id: z.string().max(120), name: z.string().trim().min(1).max(160), price: z.number().int().min(0), qty: z.number().int().min(1).max(50), size: z.string().max(30).nullable().optional() });
const orderSchema = z.object({ customer_name: z.string().trim().min(1).max(120), customer_email: z.string().trim().email().max(200).optional().or(z.literal("")), customer_phone: z.string().trim().min(7).max(30), address: z.string().trim().min(1).max(300), city: z.string().trim().min(1).max(100), county: z.string().trim().min(1).max(100), notes: z.string().trim().max(500).optional().or(z.literal("")), items: z.array(itemSchema).min(1).max(50), subtotal: z.number().int().min(0), shipping: z.number().int().min(0), total: z.number().int().min(0), payment_method: z.enum(["mpesa", "cod", "whatsapp"]), order_number: z.string().regex(/^MO-[A-Z0-9-]{6,20}$/) });

export const createOrder = createServerFn({ method: "POST" }).validator((input: unknown) => orderSchema.parse(input)).handler(async ({ data }) => {
  const { firestore } = getFirebaseAdmin();
  const catalog = await loadCatalog();
  const items = data.items.map((item) => {
    const product = catalog.find((p) => p.id === item.id);
    if (!product) throw new Error("A product in your bag is no longer available.");
    return { ...item, name: product.name, price: product.price };
  });
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const doc = await firestore.collection("orders").add({ ...data, items, subtotal, total: subtotal + data.shipping, customer_email: data.customer_email || null, notes: data.notes || null, payment_status: data.payment_method === "cod" ? "cod_pending" : "pending", fulfillment_status: "new", created_at: new Date().toISOString(), createdAt: FieldValue.serverTimestamp() });
  return { id: doc.id, order_number: data.order_number };
});

export const mockMpesaStkPush = createServerFn({ method: "POST" }).validator((input: unknown) => z.object({ order_id: z.string().min(1), phone: z.string().min(7).max(30) }).parse(input)).handler(async () => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return { success: false, receipt: null, simulated: true };
});

export const listOrders = createServerFn({ method: "GET" }).middleware([requireFirebaseAuth]).handler(async ({ context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  const { firestore } = getFirebaseAdmin();
  const snapshot = await firestore.collection("orders").orderBy("createdAt", "desc").limit(500).get();
  return snapshot.docs.map((doc) => { const { createdAt: _ts, ...data } = doc.data(); return { ...data, id: doc.id, created_at: data.created_at ?? "" }; });
});

export const updateOrderStatus = createServerFn({ method: "POST" }).middleware([requireFirebaseAuth]).validator((input: unknown) => z.object({ id: z.string().min(1), fulfillment_status: z.enum(["new", "confirmed", "packed", "dispatched", "delivered", "cancelled"]).optional(), payment_status: z.enum(["pending", "paid", "failed", "cod_pending", "refunded"]).optional() }).refine((value) => value.fulfillment_status || value.payment_status).parse(input)).handler(async ({ data, context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  const patch: Record<string, string> = {};
  if (data.fulfillment_status) patch.fulfillment_status = data.fulfillment_status;
  if (data.payment_status) patch.payment_status = data.payment_status;
  await getFirebaseAdmin().firestore.collection("orders").doc(data.id).update(patch);
  return { ok: true };
});

export const lookupOrder = createServerFn({ method: "POST" }).validator((input: unknown) => z.object({ order_number: z.string().trim().min(3).max(40), phone_last4: z.string().trim().regex(/^\d{4}$/) }).parse(input)).handler(async ({ data }) => {
  const { firestore } = getFirebaseAdmin();
  const rows = await firestore.collection("orders").where("order_number", "==", data.order_number).limit(1).get();
  if (rows.empty) return null;
  const row = rows.docs[0].data();
  if (typeof row.customer_phone !== "string" || row.customer_phone.slice(-4) !== data.phone_last4) return null;
  const { customer_phone: _privatePhone, createdAt: _ts, ...safe } = row;
  return safe;
});

const list = z.array(z.string().trim().min(1).max(200)).max(30);
const productSchema = z.object({ id: z.string().trim().regex(/^[a-z0-9-]{1,120}$/, "Product name needs letters or numbers"), name: z.string().trim().min(1).max(160), price: z.number().int().min(0), compareAt: z.number().int().min(0).nullable(), category: z.string().trim().min(1).max(80), tag: z.string().trim().max(30), image: z.string().url(), gallery: z.array(z.string().url()).min(1).max(8), short: z.string().trim().min(1).max(300), description: z.string().trim().min(1).max(3000), features: list, care: list, fabric: z.string().trim().max(200), sizes: list, colorNames: list, stock: z.number().int().min(0).nullable(), featured: z.boolean(), active: z.boolean() });

export const listAdminProducts = createServerFn({ method: "GET" }).middleware([requireFirebaseAuth]).handler(async ({ context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  const { firestore } = getFirebaseAdmin();
  const snapshot = await firestore.collection("products").limit(500).get();
  return snapshot.docs.map((doc) => toProduct(doc.id, doc.data()));
});

export const saveAdminProduct = createServerFn({ method: "POST" }).middleware([requireFirebaseAuth]).validator((input: unknown) => productSchema.parse(input)).handler(async ({ data, context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  const { id, ...product } = data;
  await getFirebaseAdmin().firestore.collection("products").doc(id).set({ ...product, updated_at: new Date().toISOString() }, { merge: true });
  return { ok: true };
});

export const deleteAdminProduct = createServerFn({ method: "POST" }).middleware([requireFirebaseAuth]).validator((input: unknown) => z.object({ id: z.string().min(1).max(120) }).parse(input)).handler(async ({ data, context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  await getFirebaseAdmin().firestore.collection("products").doc(data.id).delete();
  return { ok: true };
});
