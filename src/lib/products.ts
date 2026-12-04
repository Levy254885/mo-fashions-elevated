import p1 from "@/assets/prod-1.jpg";
import p2 from "@/assets/prod-2.jpg";
import p3 from "@/assets/prod-3.jpg";
import p4 from "@/assets/prod-4.jpg";
import feature from "@/assets/feature-bestseller.jpg";
import catActive from "@/assets/cat-activewear.jpg";
import catPlus from "@/assets/cat-plus.jpg";
import catShape from "@/assets/cat-shapewear.jpg";
import catWaist from "@/assets/cat-waist-trainer.jpg";

export type Category = string;

export type Product = {
  id: string;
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
  care?: string[];
  rating?: number;
  reviews?: number;
  colorNames?: string[];
  stock?: number | null;
  featured?: boolean;
  active?: boolean;
};

const CARE = [
  "Machine wash cold with like colours",
  "Do not bleach or tumble dry",
  "Reshape and lay flat to dry",
  "Do not iron print or elastic",
];

export const products: Product[] = [
  {
    id: "sculpt-shorts",
    name: "Sculpt Shaping Shorts",
    price: 2499, compareAt: 2999,
    image: p1, gallery: [p1, p3, p2, catShape],
    tag: "Best Seller", colors: 4, category: "Shapewear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    features: ["Second-skin compression fabric","Seamless smoothing high waist","No-slip silicone waistband","Breathable, tag-free construction"],
    fabric: "72% Nylon · 28% Elastane", care: CARE,
    rating: 4.8, reviews: 214,
    short: "Second-skin compression shorts with a smoothing high waist.",
    description: "Engineered in Kenya's most popular shaping fabric, the Sculpt Shaping Shorts deliver a smooth, sculpted silhouette from waist to mid-thigh. A no-slip silicone waistband keeps everything in place all day.",
  },
  {
    id: "contour-bra", name: "Contour Sports Bra", price: 1899,
    image: p2, gallery: [p2, p1, p4, catActive],
    tag: "New", colors: 3, category: "Bras",
    sizes: ["XS", "S", "M", "L", "XL"],
    features: ["Medium impact support","Buttery matte performance fabric","Removable moulded cups","Racerback for full range of motion"],
    fabric: "78% Polyamide · 22% Elastane", care: CARE, rating: 4.7, reviews: 132,
    short: "Medium-support bra with buttery matte fabric.",
    description: "The Contour Sports Bra pairs studio-grade support with our signature buttery matte finish.",
  },
  {
    id: "second-skin-leggings", name: "Second-Skin Leggings", price: 3299,
    image: p3, gallery: [p3, p1, catActive], colors: 5, category: "Activewear",
    sizes: ["XS","S","M","L","XL","XXL"],
    features: ["Sculpting high-rise waistband","Squat-proof, opaque fabric","Hidden waistband pocket","4-way stretch recovery"],
    fabric: "75% Nylon · 25% Elastane", care: CARE, rating: 4.9, reviews: 341,
    short: "High-waist sculpting leggings, engineered for every curve.",
    description: "Our best-selling leggings sculpt, lift and support for hours of movement.",
  },
  {
    id: "sculpt-bodysuit", name: "Long Sleeve Sculpt Bodysuit", price: 3899,
    image: p4, gallery: [p4, feature, p2], tag: "Best Seller", colors: 6, category: "Shapewear",
    sizes: ["S","M","L","XL","XXL"],
    features: ["All-over smoothing compression","Snap-close gusset","Second-skin long sleeves","Deep scoop back"],
    fabric: "82% Nylon · 18% Elastane", care: CARE, rating: 4.8, reviews: 189,
    short: "Signature bodysuit — smooths, lifts, defines.",
    description: "A wardrobe workhorse. Smooths from bust to hip while keeping arms comfortably contoured.",
  },
  {
    id: "signature-bodysuit", name: "The Signature Sculpt Bodysuit", price: 4499, compareAt: 4999,
    image: feature, gallery: [feature, p4, p1, catShape], tag: "Icon", colors: 8, category: "Shapewear",
    sizes: ["S","M","L","XL","XXL","3XL"],
    features: ["Signature invisible seams","Second-skin cloud-soft fabric","Adjustable straps","Snap-close gusset"],
    fabric: "78% Nylon · 22% Elastane", care: CARE, rating: 4.9, reviews: 512,
    short: "The icon. Invisible seams, second-skin fit, cloud-soft feel.",
    description: "The piece that started it all. Fits like a second skin — smoothing, lifting, defining, without a single visible seam.",
  },
  {
    id: "power-waist-trainer", name: "Power Waist Trainer", price: 2799,
    image: catWaist, gallery: [catWaist, p1, catShape], tag: "Best Seller", colors: 2, category: "Waist Trainers",
    sizes: ["S","M","L","XL","XXL"],
    features: ["9 flexible steel bones","3-row hook & eye closure","Latex-free breathable lining","Instant hourglass shape"],
    fabric: "Neoprene · Cotton lining", care: ["Hand wash cold","Air dry away from direct sun","Do not iron"],
    rating: 4.6, reviews: 98,
    short: "Instant hourglass with breathable, latex-free lining.",
    description: "Nine flexible steel bones and a triple-row closure sculpt an instant hourglass.",
  },
  {
    id: "everyday-tank", name: "Everyday Rib Tank", price: 1499,
    image: catActive, gallery: [catActive, p3, p2], tag: "New", colors: 5, category: "Activewear",
    sizes: ["XS","S","M","L","XL"],
    features: ["Soft rib performance knit","Built-in shelf bra","Cropped modern length","Machine washable"],
    fabric: "88% Nylon · 12% Elastane", care: CARE, rating: 4.7, reviews: 76,
    short: "Ribbed tank with built-in shelf bra.",
    description: "Layer it, sweat in it, live in it. Ribbed performance knit with a supportive shelf bra.",
  },
  {
    id: "curve-love-brief", name: "Curve Love Seamless Brief", price: 999,
    image: catPlus, gallery: [catPlus, catShape], colors: 6, category: "Plus Size",
    sizes: ["L","XL","XXL","3XL","4XL"],
    features: ["Ultra-soft microfibre","No visible panty line","Extended size range","Breathable cotton gusset"],
    fabric: "92% Nylon · 8% Elastane", care: CARE, rating: 4.8, reviews: 245,
    short: "Buttery soft seamless brief in extended sizes.",
    description: "Everyday comfort in our extended size range — disappears under the closest-cut styles.",
  },
  // NEW — catalogue expansion
  {
    id: "thong-shaper", name: "Barely-There Thong Shaper", price: 2199,
    image: catShape, gallery: [catShape, p1], colors: 3, category: "Shapewear",
    sizes: ["S","M","L","XL"],
    features: ["Invisible under white","Smoothing high waist","No-roll edges","Featherlight compression"],
    fabric: "76% Nylon · 24% Elastane", care: CARE, rating: 4.7, reviews: 88,
    short: "Featherlight thong shaper — invisible under the closest cuts.",
    description: "Smooth from waist to hip with zero visible line.",
  },
  {
    id: "mid-thigh-bodysuit", name: "Mid-Thigh Sculpt Bodysuit", price: 4299,
    image: catShape, gallery: [catShape, feature, p4], colors: 4, category: "Shapewear",
    sizes: ["S","M","L","XL","XXL","3XL"],
    features: ["Full-body smoothing","Adjustable straps","Snap gusset","Mid-thigh coverage"],
    fabric: "80% Nylon · 20% Elastane", care: CARE, rating: 4.8, reviews: 154,
    short: "Full-body sculpting, mid-thigh coverage.",
    description: "Sculpts torso and thighs for a seamless line under dresses.",
  },
  {
    id: "everyday-tshirt-bra", name: "Everyday T-Shirt Bra", price: 1699,
    image: p2, gallery: [p2, p4], colors: 4, category: "Bras",
    sizes: ["32B","34B","34C","36B","36C","38C"],
    features: ["Seamless moulded cups","Wireless comfort","Adjustable straps","Invisible under tees"],
    fabric: "76% Nylon · 24% Elastane", care: CARE, rating: 4.6, reviews: 112,
    short: "Wireless T-shirt bra with seamless moulded cups.",
    description: "Your daily driver — smooth cups that disappear under tees.",
  },
  {
    id: "high-impact-bra", name: "High Impact Run Bra", price: 2499,
    image: p2, gallery: [p2, catActive], tag: "New", colors: 3, category: "Bras",
    sizes: ["S","M","L","XL"],
    features: ["High impact support","Encapsulated cups","Wide racerback","Sweat-wicking"],
    fabric: "70% Polyamide · 30% Elastane", care: CARE, rating: 4.8, reviews: 63,
    short: "Lock-and-lift support for runs and HIIT.",
    description: "Encapsulated cups and wide straps for zero bounce.",
  },
  {
    id: "flow-shorts", name: "Flow Bike Shorts", price: 1899,
    image: catActive, gallery: [catActive, p3], colors: 4, category: "Activewear",
    sizes: ["XS","S","M","L","XL"],
    features: ["Buttery soft compression","Hidden waistband pocket","Squat-proof","Chafe-free flatlock seams"],
    fabric: "78% Nylon · 22% Elastane", care: CARE, rating: 4.7, reviews: 94,
    short: "Soft-touch bike shorts with hidden pocket.",
    description: "The pilates pair — buttery compression that moves with you.",
  },
  {
    id: "core-crop", name: "Core Crop Top", price: 1799,
    image: catActive, gallery: [catActive, p2], colors: 3, category: "Activewear",
    sizes: ["XS","S","M","L","XL"],
    features: ["Second-skin fit","Built-in bralette","Sweat-wicking","4-way stretch"],
    fabric: "82% Nylon · 18% Elastane", care: CARE, rating: 4.6, reviews: 58,
    short: "Studio crop with built-in bralette.",
    description: "Wear it to yoga, pair with high-rise leggings.",
  },
  {
    id: "everyday-legging", name: "Everyday Soft Legging", price: 2799,
    image: p3, gallery: [p3, catActive], colors: 6, category: "Activewear",
    sizes: ["XS","S","M","L","XL","XXL"],
    features: ["Buttery brushed inside","No-dig high waistband","Squat-proof","All-day comfort"],
    fabric: "77% Nylon · 23% Elastane", care: CARE, rating: 4.9, reviews: 267,
    short: "Cloud-soft leggings for everyday.",
    description: "The soft legging you'll live in — school run to studio.",
  },
  {
    id: "premium-waist-trainer", name: "Premium Latex Waist Trainer", price: 3499,
    image: catWaist, gallery: [catWaist, catShape], colors: 3, category: "Waist Trainers",
    sizes: ["S","M","L","XL","XXL","3XL"],
    features: ["Firm latex core","Cotton skin lining","3-row hook & eye","Postpartum-friendly"],
    fabric: "Latex · Cotton lining", care: ["Hand wash cold","Air dry"], rating: 4.7, reviews: 141,
    short: "Firm-control latex trainer with cotton skin lining.",
    description: "Postpartum-friendly firm control with breathable cotton against skin.",
  },
  {
    id: "everyday-waist-belt", name: "Everyday Waist Cincher", price: 1999,
    image: catWaist, gallery: [catWaist, p1], colors: 2, category: "Waist Trainers",
    sizes: ["S","M","L","XL"],
    features: ["Wear under everything","Adjustable velcro","Breathable neoprene-free","Everyday cinch"],
    fabric: "Nylon · Cotton lining", care: ["Hand wash cold"], rating: 4.5, reviews: 42,
    short: "Slim everyday cincher — wear under anything.",
    description: "The daily cinch — slim enough to disappear under a tee.",
  },
  {
    id: "curve-love-bodysuit", name: "Curve Love Sculpt Bodysuit", price: 4199,
    image: catPlus, gallery: [catPlus, feature, catShape], tag: "New", colors: 4, category: "Plus Size",
    sizes: ["XL","XXL","3XL","4XL","5XL"],
    features: ["Extended sizing","Sculpting compression","Snap gusset","Deep scoop back"],
    fabric: "80% Nylon · 20% Elastane", care: CARE, rating: 4.9, reviews: 76,
    short: "Sculpting bodysuit in our extended size range.",
    description: "Every curve deserves the icon. Extended sizing, same signature smoothing.",
  },
  {
    id: "curve-love-legging", name: "Curve Love Sculpt Legging", price: 3499,
    image: catPlus, gallery: [catPlus, p3], colors: 3, category: "Plus Size",
    sizes: ["XL","XXL","3XL","4XL","5XL"],
    features: ["Extended sizing","Sculpting waistband","Squat-proof","4-way stretch"],
    fabric: "76% Nylon · 24% Elastane", care: CARE, rating: 4.8, reviews: 91,
    short: "Sculpting leggings in extended sizing.",
    description: "Your curves, our signature sculpt fabric — extended for every body.",
  },
  {
    id: "curve-bralette", name: "Curve Love Wireless Bralette", price: 1899,
    image: catPlus, gallery: [catPlus, p2], colors: 3, category: "Plus Size",
    sizes: ["L","XL","XXL","3XL","4XL"],
    features: ["Wide comfort band","Wireless support","Buttery soft","Extended cup sizing"],
    fabric: "78% Nylon · 22% Elastane", care: CARE, rating: 4.7, reviews: 54,
    short: "Wireless comfort in extended sizing.",
    description: "All-day wireless support that hugs, never digs.",
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const categories: Category[] = ["Shapewear","Bras","Activewear","Waist Trainers","Plus Size"];
