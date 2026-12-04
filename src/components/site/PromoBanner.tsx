import { useStore } from "@/lib/store";

export function PromoBanner() {
  const { promo } = useStore().settings;
  if (!promo.enabled || !(promo.title || promo.image)) return null;
  return (
    <section className="bg-beige">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 py-10 grid md:grid-cols-2 gap-8 items-center">
        {promo.image && <img src={promo.image} alt={promo.title} className="w-full max-h-[420px] object-cover" />}
        <div className="text-center md:text-left">
          <p className="eyebrow text-muted-foreground">{promo.eyebrow}</p>
          <h2 className="font-serif text-3xl md:text-5xl mt-3">{promo.title}</h2>
          <p className="mt-4 text-muted-foreground">{promo.text}</p>
          {promo.buttonText && promo.link && <a href={promo.link} className="btn-luxe mt-6 inline-flex">{promo.buttonText}</a>}
        </div>
      </div>
    </section>
  );
}
