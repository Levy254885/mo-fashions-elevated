import shapewear from "@/assets/cat-shapewear.jpg";
import activewear from "@/assets/cat-activewear.jpg";
import waist from "@/assets/cat-waist-trainer.jpg";
import plus from "@/assets/cat-plus.jpg";

const cats = [
  { title: "Shapewear", img: shapewear, tag: "Sculpting essentials" },
  { title: "Activewear", img: activewear, tag: "Move with intention" },
  { title: "Waist Trainers", img: waist, tag: "Signature silhouette" },
  { title: "Plus Size", img: plus, tag: "Curves in cashmere" },
];

export function CategoryGrid() {
  return (
    <section id="shop" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex items-end justify-between mb-8 md:mb-12">
          <div>
            <p className="eyebrow text-muted-foreground">Shop by Category</p>
            <h2 className="font-serif text-3xl md:text-5xl mt-2">
              The Wardrobe, Refined.
            </h2>
          </div>
          <a
            href="#"
            className="hidden md:inline-block text-[0.72rem] tracking-[0.22em] uppercase font-medium border-b border-ink pb-1 hover:text-gold hover:border-gold transition-colors"
          >
            View All
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {cats.map((c) => (
            <a
              key={c.title}
              href="#"
              className="group hover-zoom relative block bg-beige aspect-[3/4]"
            >
              <img
                src={c.img}
                alt={c.title}
                loading="lazy"
                width={1000}
                height={1200}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-[0.6rem] md:text-[0.7rem] tracking-[0.2em] uppercase text-white/80">
                  {c.tag}
                </p>
                <h3 className="font-serif text-white text-xl md:text-2xl mt-1">
                  {c.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
