import { Link } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ title, eyebrow }: { title: string; eyebrow: string }) {
  const { products } = useStore();
  const items = [...products].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, 8);
  if (!items.length) return null;

  return (
    <section id="shop" className="py-16 md:py-24 bg-beige">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex items-end justify-between mb-8 md:mb-12">
          <div>
            <p className="eyebrow text-muted-foreground">{eyebrow}</p>
            <h2 className="font-serif text-3xl md:text-5xl mt-2">{title}</h2>
          </div>
          <Link
            to="/shop"
            className="hidden md:inline-block text-[0.72rem] tracking-[0.22em] uppercase font-medium border-b border-ink pb-1 hover:text-gold hover:border-gold transition-colors"
          >
            Shop All
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-10 flex md:hidden justify-center">
          <Link to="/shop" className="btn-luxe-outline">Shop All</Link>
        </div>
      </div>
    </section>
  );
}
