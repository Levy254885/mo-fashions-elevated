import { createFileRoute, Link } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { useWishlist } from "@/lib/wishlist";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/wishlist")({
  ssr: false,
  component: WishlistPage,
  head: () => ({
    meta: [
      { title: "Your Wishlist — MO Fashions Kenya" },
      { name: "description", content: "Save your favourite MO Fashions Kenya pieces for later — shapewear, activewear, bras and more." },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function WishlistPage() {
  const { ids, clear } = useWishlist();
  const { products } = useStore();
  const items = products.filter((p) => ids.includes(p.id));

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="bg-background min-h-[60vh]">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-10 md:py-14">
          <div className="flex items-end justify-between flex-wrap gap-3">
            <div>
              <p className="eyebrow text-muted-foreground">Saved for later</p>
              <h1 className="font-serif text-4xl md:text-5xl mt-2">Your Wishlist</h1>
              <p className="mt-2 text-sm text-muted-foreground">{items.length} {items.length === 1 ? "piece" : "pieces"} saved</p>
            </div>
            {items.length > 0 && (
              <button onClick={clear} className="text-xs tracking-wider uppercase text-muted-foreground hover:text-ink underline">
                Clear wishlist
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="mt-16 border border-border p-16 text-center">
              <p className="font-serif text-2xl">Nothing saved yet.</p>
              <p className="mt-2 text-sm text-muted-foreground">Tap the heart on any product to save it here.</p>
              <Link to="/shop" className="btn-luxe mt-6 inline-flex">Explore the Shop</Link>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
              {items.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
