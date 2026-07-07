import p1 from "@/assets/prod-1.jpg";
import p2 from "@/assets/prod-2.jpg";
import p3 from "@/assets/prod-3.jpg";
import p4 from "@/assets/prod-4.jpg";
import feature from "@/assets/feature-bestseller.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  tag?: string | null;
  colors?: number;
  description?: string;
};

export const products: Product[] = [
  {
    id: "sculpt-shorts",
    name: "Sculpt Shaping Shorts",
    price: 2499,
    image: p1,
    tag: "Best Seller",
    colors: 4,
    description: "Second-skin compression shorts with a smoothing high waist.",
  },
  {
    id: "contour-bra",
    name: "Contour Sports Bra",
    price: 1899,
    image: p2,
    tag: "New",
    colors: 3,
    description: "Medium-support bra with buttery matte fabric.",
  },
  {
    id: "second-skin-leggings",
    name: "Second-Skin Leggings",
    price: 3299,
    image: p3,
    colors: 5,
    description: "High-waist sculpting leggings, engineered for every curve.",
  },
  {
    id: "sculpt-bodysuit",
    name: "Long Sleeve Sculpt Bodysuit",
    price: 3899,
    image: p4,
    tag: "Best Seller",
    colors: 6,
    description: "Signature bodysuit — smooths, lifts, defines.",
  },
  {
    id: "signature-bodysuit",
    name: "The Signature Sculpt Bodysuit",
    price: 4499,
    image: feature,
    tag: "Icon",
    colors: 8,
    description: "The icon. Invisible seams, second-skin fit, cloud-soft feel.",
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
