import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart, fmtKsh } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const saved = has(product.id);

  return (
    <article className="group flex flex-col">
      <Link
        to="/products/$slug"
        params={{ slug: product.id }}
        className="relative block hover-zoom bg-white aspect-[4/5] overflow-hidden"
        aria-label={product.name}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={800}
          height={1000}
          className="h-full w-full object-cover"
        />
        {product.tag && (
          <span className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 text-[0.6rem] tracking-[0.18em] uppercase font-semibold">
            {product.tag}
          </span>
        )}
        <button
          type="button"
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={saved}
          onClick={(e) => { e.preventDefault(); toggle(product.id); }}
          className="absolute top-3 right-3 h-9 w-9 flex items-center justify-center bg-white/95 backdrop-blur rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"
        >
          <Heart className={`h-4 w-4 transition-all ${saved ? "fill-current text-gold" : ""}`} />
        </button>
      </Link>

      <div className="mt-3 md:mt-4 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2 min-w-0">
          <Link
            to="/products/$slug"
            params={{ slug: product.id }}
            className="text-sm font-medium hover:text-gold transition-colors truncate"
          >
            {product.name}
          </Link>
          <p className="text-[0.65rem] tracking-[0.18em] uppercase text-muted-foreground shrink-0 hidden sm:block">
            {product.colors} colours
          </p>
        </div>
        <div className="flex items-baseline gap-2">
          <p className="text-sm font-semibold">{fmtKsh(product.price)}</p>
          {product.compareAt && (
            <p className="text-xs text-muted-foreground line-through">
              {fmtKsh(product.compareAt)}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => add(product.id)}
          className="mt-1 inline-flex items-center justify-center gap-2 border border-ink bg-background text-ink py-2.5 text-[0.65rem] tracking-[0.22em] uppercase font-semibold hover:bg-ink hover:text-white transition-colors"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add to Bag
        </button>
      </div>
    </article>
  );
}
