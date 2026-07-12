import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const itemSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  qty: z.number().int().min(1).max(50),
  size: z.string().optional().nullable(),
});

const createOrderSchema = z.object({
  customer_name: z.string().trim().min(1).max(120),
  customer_email: z.string().trim().email().max(200).optional().or(z.literal("")),
  customer_phone: z.string().trim().min(7).max(30),
  address: z.string().trim().min(1).max(300),
  city: z.string().trim().min(1).max(100),
  county: z.string().trim().min(1).max(100),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  items: z.array(itemSchema).min(1).max(50),
  subtotal: z.number().int().min(0),
  shipping: z.number().int().min(0),
  total: z.number().int().min(0),
  payment_method: z.enum(["mpesa", "cod"]),
});

function orderNumber() {
  return `MO-${Date.now().toString().slice(-8)}`;
}

export const createOrder = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => createOrderSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const order_number = orderNumber();
    const { data: row, error } = await supabaseAdmin
      .from("orders")
      .insert({
        order_number,
        customer_name: data.customer_name,
        customer_email: data.customer_email || null,
        customer_phone: data.customer_phone,
        address: data.address,
        city: data.city,
        county: data.county,
        notes: data.notes || null,
        items: data.items,
        subtotal: data.subtotal,
        shipping: data.shipping,
        total: data.total,
        payment_method: data.payment_method,
        payment_status: data.payment_method === "cod" ? "cod_pending" : "pending",
        fulfillment_status: "new",
      })
      .select("id, order_number")
      .single();
    if (error) throw new Error(error.message);
    return { id: row.id, order_number: row.order_number };
  });

// Mock M-Pesa STK Push — simulates Daraja, updates the order.
export const mockMpesaStkPush = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({ order_id: z.string().uuid(), phone: z.string().min(7) }).parse(d),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await new Promise((r) => setTimeout(r, 1500)); // simulate STK wait
    const success = true; // mock always succeeds; toggle for demos
    const receipt = success ? `MPESA${Math.random().toString(36).slice(2, 10).toUpperCase()}` : null;
    const { error } = await supabaseAdmin
      .from("orders")
      .update({
        payment_status: success ? "paid" : "failed",
        mpesa_receipt: receipt,
      })
      .eq("id", data.order_id);
    if (error) throw new Error(error.message);
    return { success, receipt };
  });

export const listOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId, _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("orders").select("*").order("created_at", { ascending: false }).limit(500);
    if (error) throw new Error(error.message);
    return data ?? [];
  });

export const updateOrderStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) =>
    z.object({
      id: z.string().uuid(),
      fulfillment_status: z.enum(["new","confirmed","packed","dispatched","delivered","cancelled"]).optional(),
      payment_status: z.enum(["pending","paid","failed","cod_pending","refunded"]).optional(),
    }).parse(d),
  )
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId, _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const patch: { fulfillment_status?: string; payment_status?: string } = {};
    if (data.fulfillment_status) patch.fulfillment_status = data.fulfillment_status;
    if (data.payment_status) patch.payment_status = data.payment_status;
    const { error } = await supabaseAdmin.from("orders").update(patch).eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

// Public order lookup — order number + last 4 digits of phone.
// No auth required; returns a narrow safe view only.
export const lookupOrder = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({
      order_number: z.string().trim().min(3).max(40),
      phone_last4: z.string().trim().regex(/^\d{4}$/),
    }).parse(d),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("orders")
      .select("order_number, customer_name, customer_phone, fulfillment_status, payment_status, payment_method, total, city, county, created_at, mpesa_receipt, items")
      .eq("order_number", data.order_number)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!row) return null;
    if (!row.customer_phone || row.customer_phone.slice(-4) !== data.phone_last4) return null;
    // Strip phone before returning to client
    const { customer_phone: _drop, ...safe } = row;
    return safe;
  });
