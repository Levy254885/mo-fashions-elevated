import feature from "@/assets/feature-bestseller.jpg";
import catShape from "@/assets/cat-shapewear.jpg";
import catActive from "@/assets/cat-activewear.jpg";
import catPlus from "@/assets/cat-plus.jpg";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  date: string;
  readTime: string;
  author: string;
  tags: string[];
  content: string; // simple markdown-lite: paragraphs separated by blank lines, ## headings supported
};

export const posts: BlogPost[] = [
  {
    slug: "shapewear-fit-guide-kenya",
    title: "How to Pick Shapewear That Actually Fits in Kenya's Heat",
    excerpt:
      "Fabric weight, compression level and sizing all matter. Here's how we pick shapewear that sculpts without overheating — even in Mombasa.",
    cover: catShape,
    date: "2026-06-18",
    readTime: "6 min",
    author: "The MO Fashions Team",
    tags: ["Shapewear", "Fit Guide", "Kenya"],
    content: `Shapewear should disappear under your outfit — never fight it. In Nairobi, Mombasa or Kisumu, the wrong fabric will leave you sweating before lunch. Here's what we look for.

## Start with your outcome, not your size

The size on the tag matters less than the *silhouette* you want. A smoothing brief for everyday wear and an all-in-one bodysuit for a fitted dress solve very different problems. Ask: do I want light smoothing, medium sculpt, or firm hold?

## Fabric weight matters more in East Africa

Look for **breathable nylon-elastane blends** with mesh panels around the tummy and bust. Latex and rubber compression is dramatic, but hot — save it for cooler evenings.

## The two-finger test

Pull the waistband away from your skin. If two fingers slip under easily and it snaps back flat, the size is right. If nothing moves, size up. If four fingers fit, size down.

## Colour matches skin, not the outfit

Under white or nude, shapewear should match your skin tone — not the fabric on top. That's what makes it truly invisible.

## Care = longevity

Hand wash cold, lay flat to dry. A quality shaper lasts 12+ months of daily wear when you skip the dryer.

Ready to try? Start with the [Sculpt Shaping Shorts](/products/sculpt-shorts) or the [Signature Sculpt Bodysuit](/products/signature-bodysuit).`,
  },
  {
    slug: "activewear-nairobi-workout-guide",
    title: "Studio-to-Street: Activewear That Works From The Gym To The Matatu",
    excerpt:
      "Nairobi women told us they need one set that survives a HIIT class, school run and coffee after. This is the edit we built for them.",
    cover: catActive,
    date: "2026-05-27",
    readTime: "5 min",
    author: "The MO Fashions Team",
    tags: ["Activewear", "Styling"],
    content: `Between traffic, work, kids and the gym, no one has time to change three times a day. Here's how to build an activewear capsule that carries the whole day.

## The three pieces you need

- **High-rise sculpt leggings** — squat-proof, sweat-wicking, and dark enough to hide chalk marks
- **Medium-support bra** — comfortable for HIIT, sleek enough under a blazer
- **Longline tank or crop** — pairs with denim after class

## Fabric first

Look for **4-way stretch** with a **buttery brushed inside**. Cotton feels good in the store, but soaks with sweat and clings. Performance nylon dries in minutes.

## Colour strategy

Neutrals (black, mocha, warm nude) travel further than bright prints. Add one accent piece — a sports bra in gold or emerald — for photos and confidence.

## Styling ideas

Layer an oversized shirt over the [Second-Skin Leggings](/products/second-skin-leggings) with sneakers for errands. Swap to gold hoops and heeled sandals for evening drinks.

## The washing rule

Wash inside out on a cold cycle. Never fabric softener — it kills the stretch. Air dry.

Shop the full activewear edit [here](/shop?category=Activewear).`,
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
