import { useStore } from "@/lib/store";
import { Link } from "@tanstack/react-router";

export function Hero() {
  const { hero } = useStore().settings;
  return (
    <section className="relative w-full overflow-hidden bg-beige">
      <div className="relative h-[78vh] min-h-[520px] md:h-[78vh] md:min-h-[640px] lg:h-[86vh] w-full">
        <img
          src={hero.image}
          alt="MO Fashions Kenya — Shape Your Confidence"
          className="absolute inset-0 h-full w-full object-cover object-[center_20%] md:object-[center_30%]"
          fetchPriority="high"
          width={1600}
          height={1808}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/15" />
        <div className="absolute inset-0 flex flex-col justify-end items-center text-center px-6 pb-14 md:pb-20">
          <p className="eyebrow text-white/90 mb-4 fade-up">
            {hero.eyebrow}
          </p>
          <h1 className="font-serif text-white leading-[1.02] fade-up text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl max-w-[18ch] mx-auto">
            {hero.title} <em className="italic text-gold">{hero.accent}</em>
          </h1>
          <p className="mt-5 text-white/85 max-w-md text-sm md:text-base fade-up">
            {hero.subtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 fade-up">
            <Link to="/shop" className="btn-luxe-light">{hero.buttonText}</Link>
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
