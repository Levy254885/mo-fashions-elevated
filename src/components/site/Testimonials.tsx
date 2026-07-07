const quotes = [
  {
    q: "Absolutely obsessed. The bodysuit fits like it was made for me — I've never felt more confident.",
    n: "Wanjiru K.",
    l: "Nairobi",
  },
  {
    q: "Best waist trainer I've owned. Quality is genuinely premium and delivery to Mombasa was quick.",
    n: "Amina H.",
    l: "Mombasa",
  },
  {
    q: "The leggings are cloud-soft and the plus range actually fits and flatters. Repeat customer.",
    n: "Faith O.",
    l: "Kisumu",
  },
];

export function Testimonials() {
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
