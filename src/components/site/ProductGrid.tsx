import { Heart } from "lucide-react";
import { products } from "@/lib/products";
import { useCart, fmtKsh } from "@/lib/cart";

export function ProductGrid({ title, eyebrow }: { title: string; eyebrow: string }) {
  const { add } = useCart();
  const items = products.slice(0, 4);

  return (
    <section id="shop" className="py-16 md:py-24 bg-beige">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex items-end justify-between mb-8 md:mb-12">
          <div>
            <p className="eyebrow text-muted-foreground">{eyebrow}</p>
            <h2 className="font-serif text-3xl md:text-5xl mt-2">{title}</h2>
          </div>
          <a
            href="#"
            className="hidden md:inline-block text-[0.72rem] tracking-[0.22em] uppercase font-medium border-b border-ink pb-1 hover:text-gold hover:border-gold transition-colors"
          >
            Shop All
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {items.map((p) => (
            <div key={p.id} className="group block">
              <div className="relative hover-zoom bg-white aspect-[4/5]">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover"
                />
                {p.tag && (
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 text-[0.6rem] tracking-[0.18em] uppercase font-semibold">
                    {p.tag}
                  </span>
                )}
                <button
                  aria-label="Add to wishlist"
                  className="absolute top-3 right-3 h-9 w-9 flex items-center justify-center bg-white/95 backdrop-blur rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart className="h-4 w-4" />
                </button>
                <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                  <button
                    onClick={() => add(p.id)}
                    className="w-full bg-ink text-white py-2.5 text-[0.65rem] tracking-[0.22em] uppercase font-semibold hover:bg-gold hover:text-gold-foreground transition-colors"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
              <div className="mt-3 md:mt-4">
                <h3 className="text-sm font-medium">{p.name}</h3>
                <div className="mt-1 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{fmtKsh(p.price)}</p>
                  <p className="text-[0.65rem] tracking-[0.18em] uppercase text-muted-foreground">
                    {p.colors} colours
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
