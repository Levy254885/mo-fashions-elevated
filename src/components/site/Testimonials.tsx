import { useStore } from "@/lib/store";

export function Testimonials() {
  const quotes = useStore().settings.testimonials.map((t) => ({ q: t.quote, n: t.name, l: t.location }));
  if (!quotes.length) return null;
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 text-center">
        <p className="eyebrow text-muted-foreground">Loved by Women Across Kenya</p>
        <h2 className="font-serif text-3xl md:text-5xl mt-3">
          Confidence, <em className="italic text-gold">delivered.</em>
        </h2>

        <div className="mt-14 grid md:grid-cols-3 gap-8 md:gap-12">
          {quotes.map((t) => (
            <figure key={t.n} className="text-left md:text-center">
              <div className="text-gold text-lg tracking-[0.4em]">★★★★★</div>
              <blockquote className="mt-5 font-serif text-xl md:text-2xl leading-snug">
                &ldquo;{t.q}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-[0.7rem] tracking-[0.2em] uppercase text-muted-foreground">
                {t.n} · {t.l}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
