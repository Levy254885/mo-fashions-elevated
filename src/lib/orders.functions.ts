import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { FieldValue } from "firebase-admin/firestore";
import { requireFirebaseAuth } from "@/integrations/firebase/auth-middleware";
import { getFirebaseAdmin } from "@/integrations/firebase/client.server";

const itemSchema = z.object({ id: z.string().max(120), name: z.string().trim().min(1).max(160), price: z.number().int().min(0), qty: z.number().int().min(1).max(50), size: z.string().max(30).nullable().optional() });
const orderSchema = z.object({ customer_name: z.string().trim().min(1).max(120), customer_email: z.string().trim().email().max(200).optional().or(z.literal("")), customer_phone: z.string().trim().min(7).max(30), address: z.string().trim().min(1).max(300), city: z.string().trim().min(1).max(100), county: z.string().trim().min(1).max(100), notes: z.string().trim().max(500).optional().or(z.literal("")), items: z.array(itemSchema).min(1).max(50), subtotal: z.number().int().min(0), shipping: z.number().int().min(0), total: z.number().int().min(0), payment_method: z.enum(["mpesa", "cod"]) });

export const createOrder = createServerFn({ method: "POST" }).inputValidator((input: unknown) => orderSchema.parse(input)).handler(async ({ data }) => {
  const { firestore } = getFirebaseAdmin();
  const orderNumber = `MO-${Date.now().toString().slice(-8)}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
  const doc = await firestore.collection("orders").add({ ...data, customer_email: data.customer_email || null, notes: data.notes || null, order_number: orderNumber, payment_status: data.payment_method === "cod" ? "cod_pending" : "pending", fulfillment_status: "new", created_at: new Date().toISOString(), createdAt: FieldValue.serverTimestamp() });
  return { id: doc.id, order_number: orderNumber };
});

export const mockMpesaStkPush = createServerFn({ method: "POST" }).inputValidator((input: unknown) => z.object({ order_id: z.string().min(1), phone: z.string().min(7).max(30) }).parse(input)).handler(async () => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return { success: false, receipt: null, simulated: true };
});

export const listOrders = createServerFn({ method: "GET" }).middleware([requireFirebaseAuth]).handler(async ({ context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  const { firestore } = getFirebaseAdmin();
  const snapshot = await firestore.collection("orders").orderBy("createdAt", "desc").limit(500).get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data(), created_at: doc.data().created_at ?? "" }));
});

export const updateOrderStatus = createServerFn({ method: "POST" }).middleware([requireFirebaseAuth]).inputValidator((input: unknown) => z.object({ id: z.string().min(1), fulfillment_status: z.enum(["new", "confirmed", "packed", "dispatched", "delivered", "cancelled"]).optional(), payment_status: z.enum(["pending", "paid", "failed", "cod_pending", "refunded"]).optional() }).refine((value) => value.fulfillment_status || value.payment_status).parse(input)).handler(async ({ data, context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  const patch: Record<string, string> = {};
  if (data.fulfillment_status) patch.fulfillment_status = data.fulfillment_status;
  if (data.payment_status) patch.payment_status = data.payment_status;
  await getFirebaseAdmin().firestore.collection("orders").doc(data.id).update(patch);
  return { ok: true };
});

export const lookupOrder = createServerFn({ method: "POST" }).inputValidator((input: unknown) => z.object({ order_number: z.string().trim().min(3).max(40), phone_last4: z.string().trim().regex(/^\d{4}$/) }).parse(input)).handler(async ({ data }) => {
  const { firestore } = getFirebaseAdmin();
  const rows = await firestore.collection("orders").where("order_number", "==", data.order_number).limit(1).get();
  if (rows.empty) return null;
  const row = rows.docs[0].data();
  if (typeof row.customer_phone !== "string" || row.customer_phone.slice(-4) !== data.phone_last4) return null;
  const { customer_phone: _privatePhone, ...safe } = row;
  return safe;
});

const productSchema = z.object({ id: z.string().trim().min(1).max(120), name: z.string().trim().min(1).max(160), price: z.number().int().min(0), category: z.string().trim().min(1).max(80), image: z.string().url(), short: z.string().trim().min(1).max(300), description: z.string().trim().min(1).max(3000), sizes: z.array(z.string().max(20)).max(30), active: z.boolean() });

export const listAdminProducts = createServerFn({ method: "GET" }).middleware([requireFirebaseAuth]).handler(async ({ context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  const { firestore } = getFirebaseAdmin();
  const snapshot = await firestore.collection("products").orderBy("name").limit(500).get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
});

export const saveAdminProduct = createServerFn({ method: "POST" }).middleware([requireFirebaseAuth]).inputValidator((input: unknown) => productSchema.parse(input)).handler(async ({ data, context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  const { id, ...product } = data;
  await getFirebaseAdmin().firestore.collection("products").doc(id).set({ ...product, updated_at: new Date().toISOString() }, { merge: true });
  return { ok: true };
});

export const deleteAdminProduct = createServerFn({ method: "POST" }).middleware([requireFirebaseAuth]).inputValidator((input: unknown) => z.object({ id: z.string().min(1).max(120) }).parse(input)).handler(async ({ data, context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  await getFirebaseAdmin().firestore.collection("products").doc(data.id).delete();
  return { ok: true };
});
