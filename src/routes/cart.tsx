import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { DeliveryEstimator } from "@/components/site/DeliveryEstimator";
import { MpesaLogo } from "@/components/site/MpesaBadge";
import { useCart, fmtKsh } from "@/lib/cart";
import { countyNames, getCounty } from "@/lib/counties";

export const Route = createFileRoute("/cart")({
  component: CartPage,
  head: () => ({
    meta: [
      { title: "Your Bag — MO Fashions Kenya" },
      { name: "description", content: "Review your MO Fashions Kenya bag and checkout with M-Pesa." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function CartPage() {
  const { detailed, subtotal, setQty, remove, count } = useCart();
  const [county, setCounty] = useState("Nairobi");
  const countyFee = getCounty(county).fee;
  const shipping = subtotal >= 5000 || subtotal === 0 ? 0 : countyFee;
  const total = subtotal + shipping;

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-[60vh] bg-background">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10 py-10 md:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase font-medium text-muted-foreground hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Continue Shopping
          </Link>

          <h1 className="font-serif text-4xl md:text-5xl mt-6 mb-10">
            Your Bag {count > 0 && <span className="text-muted-foreground">({count})</span>}
          </h1>

          {detailed.length === 0 ? (
            <div className="border border-border py-20 text-center">
              <p className="font-serif text-2xl">Your bag is empty.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Explore our signature edit and add your first piece.
              </p>
              <Link to="/" className="btn-luxe mt-6 inline-flex">Shop the Edit</Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-[1fr_400px] gap-10 lg:gap-16">
              <div className="divide-y divide-border border-y border-border">
                {detailed.map((i) => (
                  <div key={`${i.id}-${i.size ?? ""}`} className="flex gap-5 py-6">
                    <img
                      src={i.product.image}
                      alt={i.product.name}
                      className="w-24 md:w-32 aspect-[4/5] object-cover bg-beige shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="font-medium truncate">{i.product.name}</h3>
                          {i.size && (
                            <p className="text-xs text-muted-foreground mt-1">Size: {i.size}</p>
                          )}
                          <p className="text-sm text-muted-foreground mt-1">
                            {fmtKsh(i.product.price)}
                          </p>
                        </div>
                        <p className="font-medium shrink-0">
                          {fmtKsh(i.product.price * i.qty)}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-4">
                        <div className="inline-flex items-center border border-border">
                          <button
                            onClick={() => setQty(i.id, i.qty - 1, i.size)}
                            className="h-9 w-9 grid place-items-center hover:bg-beige"
                            aria-label="Decrease"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-10 text-center text-sm">{i.qty}</span>
                          <button
                            onClick={() => setQty(i.id, i.qty + 1, i.size)}
                            className="h-9 w-9 grid place-items-center hover:bg-beige"
                            aria-label="Increase"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => remove(i.id, i.size)}
                          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-ink"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <aside className="lg:sticky lg:top-28 h-fit space-y-5">
                <div className="border border-border p-6 md:p-8 bg-beige/40">
                  <h2 className="eyebrow mb-5">Deliver to</h2>
                  <select
                    value={county}
                    onChange={(e) => setCounty(e.target.value)}
                    className="w-full h-11 px-3 bg-background border border-border text-sm focus:outline-none focus:border-ink transition-colors mb-4"
                  >
                    {countyNames.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <DeliveryEstimator county={county} subtotal={subtotal} compact />
                </div>

                <div className="border border-border p-6 md:p-8 bg-beige/40">
                  <h2 className="eyebrow mb-6">Order Summary</h2>
                  <dl className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Subtotal</dt>
                      <dd>{fmtKsh(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Shipping to {county}</dt>
                      <dd>{shipping === 0 ? "Free" : fmtKsh(shipping)}</dd>
                    </div>
                    {subtotal > 0 && subtotal < 5000 && (
                      <p className="text-xs text-muted-foreground">
                        Add {fmtKsh(5000 - subtotal)} more for free shipping.
                      </p>
                    )}
                    <div className="border-t border-border pt-3 flex justify-between font-medium text-base">
                      <dt>Total</dt>
                      <dd>{fmtKsh(total)}</dd>
                    </div>
                  </dl>
                  <Link to="/checkout" className="btn-luxe w-full mt-6">
                    Checkout
                  </Link>
                  <div className="mt-4 flex items-center justify-center gap-2 text-[0.7rem] text-muted-foreground">
                    <MpesaLogo className="h-5" />
                    <span>
                      Pay with M-Pesa Till{" "}
                      <span className="font-medium text-ink">902931</span>
                    </span>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
