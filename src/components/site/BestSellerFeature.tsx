import feature from "@/assets/feature-bestseller.jpg";
import { useCart } from "@/lib/cart";



export function BestSellerFeature() {
  const { add } = useCart();

  return (
    <section className="bg-ink text-white">
      <div className="grid md:grid-cols-2 items-stretch">
        <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[720px]">
          <img
            src={feature}
            alt="Signature Sculpt Bodysuit"
            loading="lazy"
            width={1408}
            height={1600}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="flex items-center px-6 py-16 md:px-16 md:py-24">
          <div className="max-w-lg">
            <p className="eyebrow text-gold">The Best Seller</p>
            <h2 className="font-serif text-4xl md:text-6xl mt-4 leading-[1.05]">
              The Signature Sculpt <em className="italic text-gold">Bodysuit.</em>
            </h2>
            <p className="mt-6 text-white/70 text-base leading-relaxed">
              Second-skin compression that smooths, lifts and defines — worn under
              everything or as a piece on its own. Buttery matte fabric, invisible
              seams, and a fit that feels like nothing at all.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => add("signature-bodysuit")} className="btn-luxe-light">
                Add to Bag · KSh 4,499
              </button>
              <a href="#shop" className="btn-luxe-outline text-white border-white hover:bg-white hover:text-ink">
                Explore Best Sellers
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
              <Stat n="4.9★" l="12,400 reviews" />
              <Stat n="8" l="Skin-matched shades" />
              <Stat n="XS – 4XL" l="Every body" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="font-serif text-2xl md:text-3xl text-gold">{n}</div>
      <div className="mt-1 text-[0.65rem] tracking-[0.2em] uppercase text-white/60">
        {l}
      </div>
    </div>
  );
}
