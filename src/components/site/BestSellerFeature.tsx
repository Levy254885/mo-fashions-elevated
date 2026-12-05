import { Link } from "@tanstack/react-router";
import { useCart, fmtKsh } from "@/lib/cart";
import { useStore } from "@/lib/store";

export function BestSellerFeature() {
  const { add } = useCart();
  const { products, settings } = useStore();
  const { feature } = settings;
  const product = products.find((p) => p.id === feature.productId) ?? products.find((p) => p.featured) ?? products[0];
  if (!feature.enabled || !product) return null;
  const customImage = feature.image.startsWith("http") ? feature.image : "";

  return (
    <section className="bg-ink text-white">
      <div className="grid md:grid-cols-2 items-stretch">
        <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[720px]">
          <img src={customImage || product.image} alt={product.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="flex items-center px-6 py-16 md:px-16 md:py-24">
          <div className="max-w-lg">
            <p className="eyebrow text-gold">{feature.eyebrow}</p>
            <h2 className="font-serif text-4xl md:text-6xl mt-4 leading-[1.05]">{product.name}</h2>
            <p className="mt-6 text-white/70 text-base leading-relaxed">{feature.text || product.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button disabled={product.stock === 0} onClick={() => add(product.id, { size: product.sizes[0] })} className="btn-luxe-light disabled:opacity-50">
                {product.stock === 0 ? "Out of stock" : `Add to Bag · ${fmtKsh(product.price)}`}
              </button>
              <Link to="/products/$slug" params={{ slug: product.id }} className="btn-luxe-outline text-white border-white hover:bg-white hover:text-ink">View details</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
