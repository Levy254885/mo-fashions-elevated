import hero from "@/assets/hero-main.jpg";
import { Link } from "@tanstack/react-router";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-beige">
      <div className="relative h-[78vh] min-h-[520px] md:h-[78vh] md:min-h-[640px] lg:h-[86vh] w-full">
        <img
          src={hero}
          alt="MO Fashions Kenya — Shape Your Confidence"
          className="absolute inset-0 h-full w-full object-cover object-[center_20%] md:object-[center_30%]"
          fetchPriority="high"
          width={1600}
          height={1808}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/15" />
        <div className="absolute inset-0 flex flex-col justify-end items-center text-center px-6 pb-14 md:pb-20">
          <p className="eyebrow text-white/90 mb-4 fade-up">
            The Signature Edit · SS26
          </p>
          <h1 className="font-serif text-white leading-[1.02] fade-up text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl max-w-[18ch] mx-auto">
            Shape Your <em className="italic text-gold">Confidence.</em>
          </h1>
          <p className="mt-5 text-white/85 max-w-md text-sm md:text-base fade-up">
            Premium shapewear, bras and activewear engineered for every curve —
            crafted in cloud-soft fabrics.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 fade-up">
            <Link to="/shop" className="btn-luxe-light">Shop the Edit</Link>
            <Link
              to="/cart"
              className="btn-luxe-outline text-white border-white hover:bg-white hover:text-ink"
            >
              View Bag
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
