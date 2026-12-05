import { createServerFn } from "@tanstack/react-start";
import { FieldValue } from "firebase-admin/firestore";
import { z } from "zod";
import { requireFirebaseAuth } from "@/integrations/firebase/auth-middleware";
import { getFirebaseAdmin } from "@/integrations/firebase/client.server";
import { loadCatalog } from "./catalog.server";
import type { Product } from "./products";
import { mergeSettings, type SiteSettings } from "./settings";

const today = () => new Date(Date.now() + 3 * 3600_000).toISOString().slice(0, 10); // Nairobi date

export const getStore = createServerFn({ method: "GET" }).handler(async () => {
  let products: Product[] = [];
  let saved: Partial<SiteSettings> | undefined;
  try {
    const [catalog, doc] = await Promise.all([loadCatalog(), getFirebaseAdmin().firestore.collection("settings").doc("site").get()]);
    products = catalog;
    saved = doc.data() as Partial<SiteSettings> | undefined;
  } catch (error) {
    console.error("Store data could not be loaded", error);
  }
  return { products, settings: mergeSettings(saved) };
});

const text = z.string().trim().max(600);
const image = z.string().max(1000);
const link = z.string().max(500).regex(/^(\/(?!\/)|https:\/\/|$)/, "Links must start with / or https://");
const settingsSchema = z.object({
  announcements: z.array(text).max(10),
  hero: z.object({ eyebrow: text, title: text, accent: text, subtitle: text, buttonText: text, image }),
  promo: z.object({ enabled: z.boolean(), eyebrow: text, title: text, text, buttonText: text, link, image }),
  categories: z.array(z.object({ title: text, tag: text, image })).max(12),
  feature: z.object({ enabled: z.boolean(), eyebrow: text, productId: text, text, image }),
  valueProps: z.array(z.object({ title: text, desc: text })).max(4),
  testimonials: z.array(z.object({ quote: text, name: text, location: text })).max(12),
  newsletter: z.object({ enabled: z.boolean(), title: text, text }),
  contact: z.object({ email: z.string().trim().email().max(200), whatsapp: z.string().regex(/^\d{9,15}$/, "WhatsApp number: digits only, e.g. 254712345678"), till: text, address: text, hours: text, about: text, instagram: link, facebook: link, tiktok: link }),
});

export const saveSettings = createServerFn({ method: "POST" }).middleware([requireFirebaseAuth]).validator((input: unknown) => settingsSchema.parse(input)).handler(async ({ data, context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  await getFirebaseAdmin().firestore.collection("settings").doc("site").set(data);
  return { ok: true };
});

export const trackView = createServerFn({ method: "POST" }).validator((input: unknown) => z.object({ productId: z.string().regex(/^[a-z0-9-]{1,120}$/).optional() }).parse(input)).handler(async ({ data }) => {
  const patch: Record<string, unknown> = { date: today() };
  if (data.productId) patch.products = { [data.productId]: FieldValue.increment(1) };
  else patch.views = FieldValue.increment(1);
  await getFirebaseAdmin().firestore.collection("analytics").doc(today()).set(patch, { merge: true });
  return { ok: true };
});

export const getTraffic = createServerFn({ method: "GET" }).middleware([requireFirebaseAuth]).handler(async ({ context }) => {
  if (!context.isAdmin) throw new Error("Forbidden");
  const snapshot = await getFirebaseAdmin().firestore.collection("analytics").orderBy("date", "desc").limit(30).get();
  return snapshot.docs.map((doc) => ({ date: String(doc.data().date), views: Number(doc.data().views ?? 0), products: (doc.data().products ?? {}) as Record<string, number> }));
});
