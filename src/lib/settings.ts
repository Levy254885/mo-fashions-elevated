import hero from "@/assets/hero-main.jpg";
import feature from "@/assets/feature-bestseller.jpg";
import shapewear from "@/assets/cat-shapewear.jpg";
import activewear from "@/assets/cat-activewear.jpg";
import waist from "@/assets/cat-waist-trainer.jpg";
import plus from "@/assets/cat-plus.jpg";

export const defaultSettings = {
  announcements: ["Complimentary shipping on orders over KSh 5,000", "Pay with M-Pesa Till 902931", "New Season Drop — Shop Now", "Visit us at Sawa Mall, Shop G24 · Moi Avenue, Nairobi"],
  hero: { eyebrow: "The Signature Edit · SS26", title: "Shape Your", accent: "Confidence.", subtitle: "Premium shapewear, bras and activewear engineered for every curve — crafted in cloud-soft fabrics.", buttonText: "Shop the Edit", image: hero as string },
  promo: { enabled: false, eyebrow: "Limited offer", title: "", text: "", buttonText: "Shop now", link: "/shop", image: "" },
  categories: [
    { title: "Shapewear", tag: "Sculpting essentials", image: shapewear as string },
    { title: "Activewear", tag: "Move with intention", image: activewear as string },
    { title: "Waist Trainers", tag: "Signature silhouette", image: waist as string },
    { title: "Plus Size", tag: "Curves in cashmere", image: plus as string },
  ],
  feature: { enabled: true, eyebrow: "The Best Seller", productId: "", text: "", image: feature as string },
  valueProps: [
    { title: "Nationwide Delivery", desc: "Fast, tracked shipping across Kenya & East Africa." },
    { title: "Pay with M-Pesa", desc: "Secure checkout with Till 902931 & cards." },
    { title: "Easy Exchanges", desc: "14-day size exchanges on unworn pieces." },
    { title: "Premium Fabric", desc: "Buttery, breathable, sculpting — every time." },
  ],
  testimonials: [] as Array<{ quote: string; name: string; location: string }>,
  newsletter: { enabled: true, title: "Get 10% off your first order.", text: "Early access to drops, private sales and styling notes — straight to your inbox." },
  contact: { email: "mofashionske2@gmail.com", whatsapp: "254725774398", till: "902931", address: "Sawa Mall, Shop G24, Moi Avenue, Nairobi CBD", hours: "Mon–Sat · 9:00 AM – 7:30 PM", about: "Kenya's home of premium shapewear, bras and activewear. Shape Your Confidence.", instagram: "", facebook: "", tiktok: "" },
};

export type SiteSettings = typeof defaultSettings;

export function mergeSettings(saved: Partial<SiteSettings> | undefined): SiteSettings {
  const s = saved ?? {};
  return {
    announcements: s.announcements ?? defaultSettings.announcements,
    hero: { ...defaultSettings.hero, ...s.hero },
    promo: { ...defaultSettings.promo, ...s.promo },
    categories: s.categories ?? defaultSettings.categories,
    feature: { ...defaultSettings.feature, ...s.feature },
    valueProps: s.valueProps ?? defaultSettings.valueProps,
    testimonials: s.testimonials ?? defaultSettings.testimonials,
    newsletter: { ...defaultSettings.newsletter, ...s.newsletter },
    contact: { ...defaultSettings.contact, ...s.contact },
  };
}
