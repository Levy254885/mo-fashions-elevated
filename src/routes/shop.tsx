import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { z } from "zod";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { ProductCard } from "@/components/site/ProductCard";
import { categories, products } from "@/lib/products";
import { useRecentlyViewed } from "@/lib/recently-viewed";

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  category: fallback(z.string(), "").default(""),
  sort: fallback(z.string(), "featured").default("featured"),
  size: fallback(z.string(), "").default(""),
  min: fallback(z.number(), 0).default(0),
  max: fallback(z.number(), 0).default(0),
});

type SearchState = z.infer<typeof searchSchema>;

export const Route = createFileRoute("/shop")({
  validateSearch: zodValidator(searchSchema),
  component: ShopPage,
  head: () => ({
    meta: [
      { title: "Shop Shapewear, Bras & Activewear in Kenya — MO Fashions" },
      { name: "description", content: "Shop premium shapewear, bras, activewear and waist trainers in Kenya. Free delivery over KSh 5,000. M-Pesa checkout. Nationwide." },
      { property: "og:title", content: "Shop — MO Fashions Kenya" },
      { property: "og:description", content: "Premium shapewear, bras and activewear for every curve." },
      { property: "og:url", content: "/shop" },
      { name: "twitter:title", content: "Shop — MO Fashions Kenya" },
      { name: "twitter:description", content: "Premium shapewear, bras and activewear for every curve." },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
});

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "name", label: "Name A–Z" },
];

const PRICE_BUCKETS: Array<[number, number, string]> = [
  [0, 1500, "Under KSh 1,500"],
  [1500, 2500, "KSh 1,500 – 2,500"],
  [2500, 3500, "KSh 2,500 – 3,500"],
  [3500, 0, "KSh 3,500+"],
];

function ShopPage() {
  const { q, category, sort, size, min, max } = Route.useSearch();
  const navigate = useNavigate({ from: "/shop" });
  const [filtersOpen, setFiltersOpen] = useState(false);
  const recentIds = useRecentlyViewed();

  const allSizes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set);
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchesQ = !query ||
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query);
      const matchesCat = !category || p.category === category;
      const matchesSize = !size || p.sizes.includes(size);
      const matchesMin = !min || p.price >= min;
      const matchesMax = !max || p.price <= max;
      return matchesQ && matchesCat && matchesSize && matchesMin && matchesMax;
    });
    switch (sort) {
      case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break;
      case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
      case "rating": list = [...list].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)); break;
      case "name": list = [...list].sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return list;
  }, [q, category, sort, size, min, max]);

  const recentProducts = useMemo(
    () => recentIds.map((id) => products.find((p) => p.id === id)).filter(Boolean).slice(0, 4) as typeof products,
    [recentIds],
  );

  const setParam = <K extends keyof SearchState>(k: K, v: SearchState[K]) =>
    navigate({ search: (prev: SearchState) => ({ ...prev, [k]: v }) });

  const setPrice = (lo: number, hi: number) =>
    navigate({ search: (prev: SearchState) => ({ ...prev, min: lo, max: hi }) });

  const clearAll = () =>
    navigate({ search: { q: "", category: "", sort: "featured", size: "", min: 0, max: 0 } });

  const activeFilters = (q ? 1 : 0) + (category ? 1 : 0) + (size ? 1 : 0) + (min || max ? 1 : 0);
  const priceLabel = min || max
    ? PRICE_BUCKETS.find(([lo, hi]) => lo === min && hi === max)?.[2] ?? `KSh ${min}–${max || "+"}`
    : "";

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="bg-background">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10 py-10 md:py-14">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow text-muted-foreground">The Edit</p>
            <h1 className="font-serif text-4xl md:text-5xl mt-2">
              {category || "Shop All"}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Sculpting shapewear, everyday essentials and studio-grade activewear.
            </p>
          </div>

          {/* Search + toolbar */}
          <div className="mt-10 flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setParam("q", e.target.value)}
                placeholder="Search products…"
                className="w-full h-11 pl-10 pr-9 bg-background border border-border text-sm focus:outline-none focus:border-ink transition-colors"
              />
              {q && (
                <button onClick={() => setParam("q", "")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted-foreground hover:text-ink"
                  aria-label="Clear search">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button onClick={() => setFiltersOpen((v) => !v)}
                className="inline-flex items-center gap-2 h-11 px-4 border border-border text-[0.7rem] tracking-[0.2em] uppercase font-medium hover:border-ink">
                <SlidersHorizontal className="h-4 w-4" />
                Filter {activeFilters > 0 && `(${activeFilters})`}
              </button>
              <select value={sort} onChange={(e) => setParam("sort", e.target.value)}
                className="h-11 px-3 border border-border text-sm bg-background focus:outline-none focus:border-ink">
                {sortOptions.map((o) => <option key={o.value} value={o.value}>Sort: {o.label}</option>)}
              </select>
            </div>
          </div>

          {/* Filter panel */}
          {filtersOpen && (
            <div className="mt-4 border border-border p-5 md:p-6 grid md:grid-cols-3 gap-6 bg-beige/30">
              <div>
                <p className="eyebrow mb-3">Category</p>
                <div className="flex flex-wrap gap-2">
                  <FilterChip active={!category} onClick={() => setParam("category", "")}>All</FilterChip>
                  {categories.map((c) => (
                    <FilterChip key={c} active={category === c} onClick={() => setParam("category", c)}>{c}</FilterChip>
                  ))}
                </div>
              </div>
              <div>
                <p className="eyebrow mb-3">Size</p>
                <div className="flex flex-wrap gap-2">
                  <FilterChip active={!size} onClick={() => setParam("size", "")}>Any</FilterChip>
                  {allSizes.map((s) => (
                    <FilterChip key={s} active={size === s} onClick={() => setParam("size", s)}>{s}</FilterChip>
                  ))}
                </div>
              </div>
              <div>
                <p className="eyebrow mb-3">Price</p>
                <div className="flex flex-wrap gap-2">
                  <FilterChip active={!min && !max} onClick={() => setPrice(0, 0)}>Any</FilterChip>
                  {PRICE_BUCKETS.map(([lo, hi, label]) => (
                    <FilterChip key={label} active={min === lo && max === hi} onClick={() => setPrice(lo, hi)}>{label}</FilterChip>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Active filters row */}
          <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground gap-3 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <p>{filtered.length} {filtered.length === 1 ? "product" : "products"}</p>
              {category && <ActiveChip onClear={() => setParam("category", "")}>{category}</ActiveChip>}
              {size && <ActiveChip onClear={() => setParam("size", "")}>Size {size}</ActiveChip>}
              {priceLabel && <ActiveChip onClear={() => setPrice(0, 0)}>{priceLabel}</ActiveChip>}
              {q && <ActiveChip onClear={() => setParam("q", "")}>"{q}"</ActiveChip>}
              {activeFilters > 0 && (
                <button onClick={clearAll} className="underline hover:text-ink ml-1">Clear all</button>
              )}
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="mt-16 border border-border p-16 text-center">
              <p className="font-serif text-2xl">No matches</p>
              <p className="mt-2 text-sm text-muted-foreground">Try a different search or clear your filters.</p>
              <button onClick={clearAll} className="btn-luxe mt-6">Reset filters</button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}

          {recentProducts.length > 0 && (
            <section className="mt-20 md:mt-24 border-t border-border pt-12">
              <h2 className="font-serif text-2xl md:text-3xl mb-6">Recently viewed</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
                {recentProducts.map((p) => <ProductCard key={p.id} product={p} />)}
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

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick}
      className={`px-3 h-9 text-[0.68rem] tracking-[0.18em] uppercase border transition-colors ${
        active ? "border-ink bg-ink text-white" : "border-border hover:border-ink"
      }`}>
      {children}
    </button>
  );
}

function ActiveChip({ children, onClear }: { children: React.ReactNode; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 border border-ink px-2 py-1 text-ink">
      {children}
      <button onClick={onClear} aria-label="Remove filter" className="hover:text-destructive">
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}
