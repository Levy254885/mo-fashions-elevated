import { getFirebaseAdmin } from "@/integrations/firebase/client.server";
import { products as samples, type Product } from "./products";

export function toProduct(id: string, d: Record<string, any>): Product {
  const images: string[] = Array.isArray(d.gallery) && d.gallery.length ? d.gallery : d.image ? [d.image] : [];
  return {
    id,
    name: d.name ?? "Untitled",
    price: Number(d.price) || 0,
    compareAt: d.compareAt || undefined,
    image: d.image ?? images[0] ?? "",
    gallery: images,
    tag: d.tag || null,
    category: d.category ?? "Shapewear",
    sizes: d.sizes ?? [],
    features: d.features ?? [],
    fabric: d.fabric || undefined,
    care: d.care?.length ? d.care : undefined,
    short: d.short ?? "",
    description: d.description ?? "",
    colorNames: d.colorNames ?? [],
    colors: d.colorNames?.length || undefined,
    stock: typeof d.stock === "number" ? d.stock : null,
    featured: !!d.featured,
    active: d.active !== false,
  };
}

// Sample products are shown only while the store has no products of its own.
export async function loadCatalog(): Promise<Product[]> {
  const snapshot = await getFirebaseAdmin().firestore.collection("products").limit(500).get();
  if (snapshot.empty) return samples;
  return snapshot.docs.map((doc) => toProduct(doc.id, doc.data())).filter((p) => p.active);
}
