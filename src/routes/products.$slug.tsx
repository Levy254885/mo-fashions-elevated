import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Heart, ShieldCheck, Truck, RefreshCcw } from "lucide-react";
import { useState } from "react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { ProductCard } from "@/components/site/ProductCard";
import { getProduct, products } from "@/lib/products";
import { useCart, fmtKsh } from "@/lib/cart";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ params, loaderData }) => {
    const p = loaderData?.product;
    if (!p) return {};
    const title = `${p.name} — MO Fashions Kenya`;
    const description = `${p.short} ${p.category} · ${p.sizes.join(", ")}. From ${fmtKsh(
      p.price,
    )}. Free delivery over KSh 5,000 · M-Pesa checkout.`;
    const url = `/products/${params.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: description.slice(0, 158) },
        { property: "og:title", content: p.name },
        { property: "og:description", content: p.short },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
        { property: "product:price:amount", content: String(p.price) },
        { property: "product:price:currency", content: "KES" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: p.name },
        { name: "twitter:description", content: p.short },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            description: p.description,
            category: p.category,
            sku: p.id,
            brand: { "@type": "Brand", name: "MO Fashions Kenya" },
            offers: {
              "@type": "Offer",
              url,
              priceCurrency: "KES",
              price: p.price,
              availability: "https://schema.org/InStock",
              itemCondition: "https://schema.org/NewCondition",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              reviewCount: "127",
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "/" },
              { "@type": "ListItem", position: 2, name: "Shop", item: "/shop" },
              { "@type": "ListItem", position: 3, name: p.category, item: `/shop?category=${encodeURIComponent(p.category)}` },
              { "@type": "ListItem", position: 4, name: p.name, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: ProductPage,
  errorComponent: ({ error }) => (
    <div className="min-h-screen grid place-items-center p-6 text-center">
      <div>
        <h1 className="font-serif text-3xl">Something went wrong</h1>
        <p className="text-sm text-muted-foreground mt-2">{error.message}</p>
        <Link to="/shop" className="btn-luxe mt-6 inline-flex">Back to Shop</Link>
      </div>
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center p-6 text-center">
      <div>
        <h1 className="font-serif text-4xl">Product not found</h1>
        <p className="text-sm text-muted-foreground mt-2">This piece may have sold out.</p>
        <Link to="/shop" className="btn-luxe mt-6 inline-flex">Continue Shopping</Link>
      </div>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add, setOpen } = useCart();
  const [size, setSize] = useState<string | undefined>(product.sizes[1] ?? product.sizes[0]);
  const [activeImg, setActiveImg] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const gallery = product.gallery ?? [product.image];
  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleAdd = () => { if (!size) return; add(product.id, { size }); setOpen(true); };
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  const rating = product.rating ?? 4.8;
  const reviews = product.reviews ?? 87;

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="bg-background">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-6 md:py-10">
          <nav className="text-[0.7rem] tracking-[0.2em] uppercase text-muted-foreground flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-ink">Home</Link><span>/</span>
            <Link to="/shop" search={{ q: "", category: product.category, sort: "featured" }} className="hover:text-ink">{product.category}</Link>
            <span>/</span><span className="text-ink">{product.name}</span>
          </nav>

          <Link to="/shop" search={{ q: "", category: "", sort: "featured" }}
            className="mt-6 inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase font-medium text-muted-foreground hover:text-ink">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Shop
          </Link>

          <div className="mt-6 grid lg:grid-cols-[1fr_460px] gap-8 lg:gap-16">
            {/* Gallery with zoom */}
            <div className="grid grid-cols-[80px_1fr] gap-3 md:gap-4">
              <div className="flex flex-col gap-2">
                {gallery.map((img: string, idx: number) => (
                  <button key={idx} onClick={() => setActiveImg(idx)}
                    className={`aspect-[4/5] bg-beige border ${idx === activeImg ? "border-ink" : "border-transparent"}`}
                    aria-label={`View image ${idx + 1}`}>
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <div
                className="bg-beige aspect-[4/5] overflow-hidden relative cursor-zoom-in"
                onMouseMove={onMove} onMouseLeave={() => setZoom(null)}
              >
                <img src={gallery[activeImg]} alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-200"
                  style={zoom ? { transform: "scale(2)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
              </div>
            </div>

            {/* Details */}
            <div className="lg:sticky lg:top-28 h-fit">
              {product.tag && (
                <span className="inline-block bg-gold/20 text-ink px-2.5 py-1 text-[0.6rem] tracking-[0.2em] uppercase font-semibold mb-4">{product.tag}</span>
              )}
              <h1 className="font-serif text-3xl md:text-4xl">{product.name}</h1>
              <div className="mt-2 flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
                  {[1,2,3,4,5].map((n) => (
                    <span key={n} className={n <= Math.round(rating) ? "text-gold" : "text-muted-foreground/40"}>★</span>
                  ))}
                </div>
                <span>{rating.toFixed(1)} · {reviews} reviews</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{product.short}</p>

              <div className="mt-5 flex items-baseline gap-3">
                <p className="font-serif text-3xl">{fmtKsh(product.price)}</p>
                {product.compareAt && <p className="text-muted-foreground line-through">{fmtKsh(product.compareAt)}</p>}
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="eyebrow">Size</p>
                  <Link to="/size-guide" className="text-[0.7rem] tracking-[0.18em] uppercase text-muted-foreground hover:text-ink">Size Guide</Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s: string) => (
                    <button key={s} onClick={() => setSize(s)}
                      className={`min-w-12 h-11 px-3 border text-sm transition-colors ${size === s ? "border-ink bg-ink text-white" : "border-border hover:border-ink"}`}>{s}</button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button onClick={handleAdd} className="btn-luxe flex-1">Add to Bag — {fmtKsh(product.price)}</button>
                <button aria-label="Wishlist" className="h-[46px] w-[46px] border border-ink grid place-items-center hover:bg-ink hover:text-white transition-colors">
                  <Heart className="h-4 w-4" />
                </button>
              </div>

              <ul className="mt-8 grid grid-cols-3 gap-3 text-[0.65rem] tracking-[0.16em] uppercase text-muted-foreground">
                <li className="flex flex-col items-center text-center gap-1.5 border border-border p-3"><Truck className="h-4 w-4 text-gold" strokeWidth={1.5} />Free over 5K</li>
                <li className="flex flex-col items-center text-center gap-1.5 border border-border p-3"><RefreshCcw className="h-4 w-4 text-gold" strokeWidth={1.5} />7-day returns</li>
                <li className="flex flex-col items-center text-center gap-1.5 border border-border p-3"><ShieldCheck className="h-4 w-4 text-gold" strokeWidth={1.5} />Secure M-Pesa</li>
              </ul>

              <section className="mt-10">
                <h2 className="eyebrow mb-3">Description</h2>
                <p className="text-sm leading-relaxed text-foreground/80">{product.description}</p>
              </section>

              <section className="mt-8">
                <h2 className="eyebrow mb-3">Features</h2>
                <ul className="space-y-2">
                  {product.features.map((f: string) => (
                    <li key={f} className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-gold shrink-0 mt-0.5" /><span>{f}</span></li>
                  ))}
                </ul>
              </section>

              {product.fabric && (
                <section className="mt-8"><h2 className="eyebrow mb-3">Fabric</h2><p className="text-sm text-muted-foreground">{product.fabric}</p></section>
              )}
              {product.care && (
                <section className="mt-8">
                  <h2 className="eyebrow mb-3">Care</h2>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    {product.care.map((c: string) => <li key={c}>· {c}</li>)}
                  </ul>
                </section>
              )}

              <section className="mt-10 border-t border-border pt-8">
                <h2 className="eyebrow mb-4">Customer reviews</h2>
                <div className="space-y-5">
                  {[
                    { name: "Amina W.", body: "Fits perfectly and holds beautifully. Delivery to Nairobi was next day." },
                    { name: "Njeri M.", body: "The fabric is buttery soft. I'm ordering a second colour." },
                    { name: "Faith O.", body: "Extended sizing that actually fits. Finally!" },
                  ].map((r) => (
                    <div key={r.name} className="text-sm">
                      <div className="flex items-center gap-2">
                        <div className="text-gold text-xs">★★★★★</div>
                        <span className="font-medium">{r.name}</span>
                        <span className="text-muted-foreground text-xs">· Verified buyer</span>
                      </div>
                      <p className="mt-1 text-foreground/80">{r.body}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-20 md:mt-28">
              <h2 className="font-serif text-2xl md:text-3xl mb-8">You may also love</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                {related.map((p) => (<ProductCard key={p.id} product={p} />))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
