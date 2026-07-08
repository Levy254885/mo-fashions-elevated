import p1 from "@/assets/prod-1.jpg";
import p2 from "@/assets/prod-2.jpg";
import p3 from "@/assets/prod-3.jpg";
import p4 from "@/assets/prod-4.jpg";
import feature from "@/assets/feature-bestseller.jpg";
import catActive from "@/assets/cat-activewear.jpg";
import catPlus from "@/assets/cat-plus.jpg";
import catShape from "@/assets/cat-shapewear.jpg";
import catWaist from "@/assets/cat-waist-trainer.jpg";

export type Category =
  | "Shapewear"
  | "Bras"
  | "Activewear"
  | "Waist Trainers"
  | "Plus Size";

export type Product = {
  id: string; // slug
  name: string;
  price: number;
  compareAt?: number;
  image: string;
  gallery?: string[];
  tag?: string | null;
  colors?: number;
  category: Category;
  sizes: string[];
  features: string[];
  fabric?: string;
  description: string;
  short: string;
};

export const products: Product[] = [
  {
    id: "sculpt-shorts",
    name: "Sculpt Shaping Shorts",
    price: 2499,
    compareAt: 2999,
    image: p1,
    gallery: [p1, p3, p2],
    tag: "Best Seller",
    colors: 4,
    category: "Shapewear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    features: [
      "Second-skin compression fabric",
      "Seamless smoothing high waist",
      "No-slip silicone waistband",
      "Breathable, tag-free construction",
    ],
    fabric: "72% Nylon · 28% Elastane",
    short: "Second-skin compression shorts with a smoothing high waist.",
    description:
      "Engineered in Kenya's most popular shaping fabric, the Sculpt Shaping Shorts deliver a smooth, sculpted silhouette from waist to mid-thigh. A no-slip silicone waistband keeps everything in place all day — whether under a dress at the office or your favourite denim on the weekend. Ultra-fine flatlock seams stay invisible under even the closest-cut styles.",
  },
  {
    id: "contour-bra",
    name: "Contour Sports Bra",
    price: 1899,
    image: p2,
    gallery: [p2, p1, p4],
    tag: "New",
    colors: 3,
    category: "Bras",
    sizes: ["XS", "S", "M", "L", "XL"],
    features: [
      "Medium impact support",
      "Buttery matte performance fabric",
      "Removable moulded cups",
      "Racerback for full range of motion",
    ],
    fabric: "78% Polyamide · 22% Elastane",
    short: "Medium-support bra with buttery matte fabric.",
    description:
      "The Contour Sports Bra pairs studio-grade support with our signature buttery matte finish. A supportive underband and removable moulded cups give a clean, sculpted line whether you're in the studio or running errands.",
  },
  {
    id: "second-skin-leggings",
    name: "Second-Skin Leggings",
    price: 3299,
    image: p3,
    gallery: [p3, p1, catActive],
    colors: 5,
    category: "Activewear",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    features: [
      "Sculpting high-rise waistband",
      "Squat-proof, opaque fabric",
      "Hidden waistband pocket",
      "4-way stretch recovery",
    ],
    fabric: "75% Nylon · 25% Elastane",
    short: "High-waist sculpting leggings, engineered for every curve.",
    description:
      "Our best-selling leggings sculpt, lift and support for hours of movement. The high-rise waistband stays put during the deepest squat, while our squat-proof fabric passes the bend test in every colourway.",
  },
  {
    id: "sculpt-bodysuit",
    name: "Long Sleeve Sculpt Bodysuit",
    price: 3899,
    image: p4,
    gallery: [p4, feature, p2],
    tag: "Best Seller",
    colors: 6,
    category: "Shapewear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    features: [
      "All-over smoothing compression",
      "Snap-close gusset",
      "Second-skin long sleeves",
      "Deep scoop back",
    ],
    fabric: "82% Nylon · 18% Elastane",
    short: "Signature bodysuit — smooths, lifts, defines.",
    description:
      "A wardrobe workhorse. The Long Sleeve Sculpt Bodysuit smooths from bust to hip while keeping arms comfortably contoured. Wear it solo with your favourite trousers, or as a foundation piece beneath tailoring.",
  },
  {
    id: "signature-bodysuit",
    name: "The Signature Sculpt Bodysuit",
    price: 4499,
    compareAt: 4999,
    image: feature,
    gallery: [feature, p4, p1],
    tag: "Icon",
    colors: 8,
    category: "Shapewear",
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    features: [
      "Signature invisible seams",
      "Second-skin cloud-soft fabric",
      "Adjustable straps",
      "Snap-close gusset",
    ],
    fabric: "78% Nylon · 22% Elastane",
    short: "The icon. Invisible seams, second-skin fit, cloud-soft feel.",
    description:
      "The piece that started it all. Our Signature Sculpt Bodysuit fits like a second skin — smoothing, lifting and defining without a single visible seam. Available in an extended shade range designed for East African skin tones.",
  },
  {
    id: "power-waist-trainer",
    name: "Power Waist Trainer",
    price: 2799,
    image: catWaist,
    gallery: [catWaist, p1],
    tag: "Best Seller",
    colors: 2,
    category: "Waist Trainers",
    sizes: ["S", "M", "L", "XL", "XXL"],
    features: [
      "9 flexible steel bones",
      "3-row hook & eye closure",
      "Latex-free breathable lining",
      "Instant hourglass shape",
    ],
    fabric: "Neoprene · Cotton lining",
    short: "Instant hourglass with breathable, latex-free lining.",
    description:
      "Cinch and support in one. Our Power Waist Trainer uses nine flexible steel bones and a triple-row closure to sculpt an instant hourglass, while a breathable cotton lining keeps you comfortable all day.",
  },
  {
    id: "everyday-tank",
    name: "Everyday Rib Tank",
    price: 1499,
    image: catActive,
    gallery: [catActive, p3],
    tag: "New",
    colors: 5,
    category: "Activewear",
    sizes: ["XS", "S", "M", "L", "XL"],
    features: [
      "Soft rib performance knit",
      "Built-in shelf bra",
      "Cropped modern length",
      "Machine washable",
    ],
    fabric: "88% Nylon · 12% Elastane",
    short: "Ribbed tank with built-in shelf bra.",
    description:
      "Layer it, sweat in it, live in it. Our Everyday Rib Tank pairs a soft performance rib with a supportive shelf bra for pilates, errands and everything between.",
  },
  {
    id: "curve-love-brief",
    name: "Curve Love Seamless Brief",
    price: 999,
    image: catPlus,
    gallery: [catPlus, catShape],
    colors: 6,
    category: "Plus Size",
    sizes: ["L", "XL", "XXL", "3XL", "4XL"],
    features: [
      "Ultra-soft microfibre",
      "No visible panty line",
      "Extended size range",
      "Breathable cotton gusset",
    ],
    fabric: "92% Nylon · 8% Elastane",
    short: "Buttery soft seamless brief in extended sizes.",
    description:
      "Everyday comfort in our extended size range. The Curve Love Seamless Brief disappears under the closest-cut styles — no lines, no digging, all day comfort.",
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const categories: Category[] = [
  "Shapewear",
  "Bras",
  "Activewear",
  "Waist Trainers",
  "Plus Size",
];
