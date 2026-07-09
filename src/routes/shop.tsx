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

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  category: fallback(z.string(), "").default(""),
  sort: fallback(z.string(), "featured").default("featured"),
});

export const Route = createFileRoute("/shop")({
  validateSearch: zodValidator(searchSchema),
  component: ShopPage,
  head: () => ({
    meta: [
      { title: "Shop All — MO Fashions Kenya" },
      {
        name: "description",
        content:
          "Shop premium shapewear, bras, activewear and waist trainers. Free delivery over KSh 5,000. M-Pesa checkout. Nationwide across Kenya.",
      },
      { property: "og:title", content: "Shop — MO Fashions Kenya" },
      {
        property: "og:description",
        content: "Premium shapewear, bras and activewear for every curve.",
      },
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
  { value: "name", label: "Name A–Z" },
];

function ShopPage() {
  const { q, category, sort } = Route.useSearch();
  const navigate = useNavigate({ from: "/shop" });
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchesQ =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query);
      const matchesCat = !category || p.category === category;
      return matchesQ && matchesCat;
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "name":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return list;
  }, [q, category, sort]);

  const setParam = (k: "q" | "category" | "sort", v: string) =>
    navigate({ search: (prev: { q: string; category: string; sort: string }) => ({ ...prev, [k]: v }) });

  const clearAll = () =>
    navigate({ search: { q: "", category: "", sort: "featured" } });

  const activeFilters = (q ? 1 : 0) + (category ? 1 : 0);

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

          {/* Search + filter bar */}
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
                <button
                  onClick={() => setParam("q", "")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted-foreground hover:text-ink"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setFiltersOpen((v) => !v)}
                className="lg:hidden inline-flex items-center gap-2 h-11 px-4 border border-border text-[0.7rem] tracking-[0.2em] uppercase font-medium"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filter {activeFilters > 0 && `(${activeFilters})`}
              </button>

              <div className="hidden lg:flex items-center gap-1">
                <button
                  onClick={() => setParam("category", "")}
                  className={`px-4 h-11 text-[0.7rem] tracking-[0.2em] uppercase font-medium border ${
                    !category ? "border-ink bg-ink text-white" : "border-border hover:border-ink"
                  }`}
                >
                  All
                </button>
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setParam("category", c)}
                    className={`px-4 h-11 text-[0.7rem] tracking-[0.2em] uppercase font-medium border ${
                      category === c
                        ? "border-ink bg-ink text-white"
                        : "border-border hover:border-ink"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <select
                value={sort}
                onChange={(e) => setParam("sort", e.target.value)}
                className="h-11 px-3 border border-border text-sm bg-background focus:outline-none focus:border-ink"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    Sort: {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile filter drawer */}
          {filtersOpen && (
            <div className="lg:hidden mt-4 border border-border p-4 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setParam("category", "");
                  setFiltersOpen(false);
                }}
                className={`px-3 h-9 text-[0.68rem] tracking-[0.18em] uppercase border ${
                  !category ? "border-ink bg-ink text-white" : "border-border"
                }`}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setParam("category", c);
                    setFiltersOpen(false);
                  }}
                  className={`px-3 h-9 text-[0.68rem] tracking-[0.18em] uppercase border ${
                    category === c ? "border-ink bg-ink text-white" : "border-border"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {/* Active filters + count */}
          <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
            <p>
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
              {(q || category) && (
                <>
                  {" "}·{" "}
                  <button
                    onClick={clearAll}
                    className="underline hover:text-ink"
                  >
                    Clear all
                  </button>
                </>
              )}
            </p>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="mt-16 border border-border p-16 text-center">
              <p className="font-serif text-2xl">No matches</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try a different search or clear your filters.
              </p>
              <button onClick={clearAll} className="btn-luxe mt-6">
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
