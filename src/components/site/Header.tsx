import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, Heart, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";

const nav: Array<{ label: string; category?: string }> = [
  { label: "Shapewear", category: "Shapewear" },
  { label: "Activewear", category: "Activewear" },
  { label: "Bras", category: "Bras" },
  { label: "Plus Size", category: "Plus Size" },
  { label: "Waist Trainers", category: "Waist Trainers" },
  { label: "Shop All" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();
  const { count: wishCount } = useWishlist();
  const navigate = useNavigate();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu or search open
  useEffect(() => {
    if (open || searchOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open, searchOpen]);

  const runSearch = (e: FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    setOpen(false);
    navigate({ to: "/shop", search: { q: query, category: "", sort: "featured" } });
  };

  const goCategory = (category?: string) => {
    setOpen(false);
    navigate({
      to: "/shop",
      search: { q: "", category: category ?? "", sort: "featured" },
    });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur border-b border-border"
            : "bg-background border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          {/* Mobile row */}
          <div className="flex md:hidden h-16 items-center justify-between">
            <div className="flex items-center gap-1">
              <button onClick={() => setOpen(true)} aria-label="Open menu" className="p-2 -ml-2">
                <Menu className="h-5 w-5" />
              </button>
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="p-2"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>
            <Link to="/" className="font-serif text-xl tracking-[0.08em] font-medium">
              MO<span className="text-gold">.</span>FASHIONS
            </Link>
            <div className="flex items-center gap-0">
              <Link to="/wishlist" aria-label="Wishlist" className="p-2 relative">
                <Heart className={`h-5 w-5 ${wishCount > 0 ? "fill-current text-gold" : ""}`} />
                {wishCount > 0 && (
                  <span className="absolute top-0 right-0 bg-gold text-gold-foreground text-[0.6rem] font-semibold rounded-full h-4 w-4 flex items-center justify-center">
                    {wishCount}
                  </span>
                )}
              </Link>
              <button
                aria-label="Cart"
                onClick={() => setCartOpen(true)}
                className="p-2 relative"
              >
                <ShoppingBag className="h-5 w-5" />
                {count > 0 && (
                  <span className="absolute top-0 right-0 bg-gold text-gold-foreground text-[0.6rem] font-semibold rounded-full h-4 w-4 flex items-center justify-center">
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Desktop row */}
          <div className="hidden md:grid h-20 items-center grid-cols-[1fr_auto_1fr] gap-8">
            <nav className="flex items-center gap-7 justify-start">
              {nav.slice(0, 3).map((n) => (
                <button
                  key={n.label}
                  onClick={() => goCategory(n.category)}
                  className="text-[0.72rem] tracking-[0.2em] uppercase font-medium hover:text-gold transition-colors whitespace-nowrap"
                >
                  {n.label}
                </button>
              ))}
            </nav>

            <Link
              to="/"
              className="font-serif text-2xl lg:text-3xl tracking-[0.08em] font-medium whitespace-nowrap"
            >
              MO<span className="text-gold">.</span>FASHIONS
            </Link>

            <div className="flex items-center gap-7 justify-end">
              <nav className="flex items-center gap-7">
                {nav.slice(3).map((n) => (
                  <button
                    key={n.label}
                    onClick={() => goCategory(n.category)}
                    className="text-[0.72rem] tracking-[0.2em] uppercase font-medium hover:text-gold transition-colors whitespace-nowrap"
                  >
                    {n.label}
                  </button>
                ))}
              </nav>
              <div className="flex items-center gap-1 pl-2 border-l border-border">
                <button
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search"
                  className="p-2 hover:text-gold transition-colors"
                >
                  <Search className="h-[18px] w-[18px]" />
                </button>
                <Link to="/account" aria-label="Account" className="p-2 hover:text-gold transition-colors">
                  <User className="h-[18px] w-[18px]" />
                </Link>
                <Link to="/wishlist" aria-label="Wishlist" className="p-2 hover:text-gold transition-colors relative">
                  <Heart className={`h-[18px] w-[18px] ${wishCount > 0 ? "fill-current text-gold" : ""}`} />
                  {wishCount > 0 && (
                    <span className="absolute top-1 right-1 bg-gold text-gold-foreground text-[0.6rem] font-semibold rounded-full h-4 w-4 flex items-center justify-center">
                      {wishCount}
                    </span>
                  )}
                </Link>
                <button
                  aria-label="Cart"
                  onClick={() => setCartOpen(true)}
                  className="p-2 relative hover:text-gold transition-colors"
                >
                  <ShoppingBag className="h-[18px] w-[18px]" />
                  {count > 0 && (
                    <span className="absolute top-1 right-1 bg-gold text-gold-foreground text-[0.6rem] font-semibold rounded-full h-4 w-4 flex items-center justify-center">
                      {count}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Portaled overlays — outside sticky header so iOS Safari doesn't lose them on scroll */}
      {mounted &&
        createPortal(
          <>
            {/* Mobile drawer */}
            <div
              className={`fixed inset-0 z-[80] md:hidden transition ${
                open ? "visible" : "invisible pointer-events-none"
              }`}
            >
              <div
                onClick={() => setOpen(false)}
                className={`absolute inset-0 bg-black/50 transition-opacity ${
                  open ? "opacity-100" : "opacity-0"
                }`}
              />
              <aside
                className={`absolute left-0 top-0 h-[100dvh] w-[86%] max-w-sm bg-background shadow-elegant transition-transform duration-500 flex flex-col ${
                  open ? "translate-x-0" : "-translate-x-full"
                }`}
              >
                <div className="flex items-center justify-between px-5 h-16 border-b border-border shrink-0">
                  <span className="font-serif text-xl">
                    MO<span className="text-gold">.</span>FASHIONS
                  </span>
                  <button onClick={() => setOpen(false)} aria-label="Close">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <form
                  onSubmit={runSearch}
                  className="px-5 py-4 border-b border-border shrink-0"
                >
                  <div className="flex items-center border border-border">
                    <Search className="h-4 w-4 mx-3 text-muted-foreground" />
                    <input
                      autoFocus={false}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search shapewear, bras…"
                      className="w-full h-10 bg-transparent text-sm outline-none pr-3"
                    />
                  </div>
                </form>

                <div className="flex-1 overflow-y-auto overscroll-contain p-5 flex flex-col gap-1">
                  {nav.map((n) => (
                    <button
                      key={n.label}
                      onClick={() => goCategory(n.category)}
                      className="text-left py-3 text-sm tracking-[0.18em] uppercase font-medium border-b border-border"
                    >
                      {n.label}
                    </button>
                  ))}
                  <Link
                    to="/cart"
                    onClick={() => setOpen(false)}
                    className="py-3 text-sm tracking-[0.18em] uppercase font-medium border-b border-border"
                  >
                    Bag ({count})
                  </Link>
                  <div className="mt-6 text-xs text-muted-foreground space-y-1">
                    <p className="font-medium text-ink">Sawa Mall, Moi Avenue</p>
                    <p>Nairobi, Kenya</p>
                    <p className="mt-2">M-Pesa Till <span className="font-medium text-ink">902931</span></p>
                  </div>
                </div>
              </aside>
            </div>

            {/* Search overlay */}
            <div
              className={`fixed inset-0 z-[90] transition ${
                searchOpen ? "visible" : "invisible pointer-events-none"
              }`}
            >
              <div
                onClick={() => setSearchOpen(false)}
                className={`absolute inset-0 bg-black/50 transition-opacity ${
                  searchOpen ? "opacity-100" : "opacity-0"
                }`}
              />
              <div
                className={`absolute inset-x-0 top-0 bg-background border-b border-border transition-transform duration-300 ${
                  searchOpen ? "translate-y-0" : "-translate-y-full"
                }`}
              >
                <form onSubmit={runSearch} className="mx-auto max-w-[900px] px-5 md:px-10 py-6 flex items-center gap-3">
                  <Search className="h-5 w-5 text-muted-foreground shrink-0" />
                  <input
                    autoFocus={searchOpen}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search shapewear, bras, activewear…"
                    className="w-full h-12 bg-transparent text-lg outline-none border-b border-border focus:border-ink transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                    className="p-2"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </div>
          </>,
          document.body,
        )}
    </>
  );
}
