import { Link } from "@tanstack/react-router";
import { Menu, Search, Heart, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";

const nav = [
  { label: "Shapewear", to: "/" },
  { label: "Activewear", to: "/" },
  { label: "Bras", to: "/" },
  { label: "Plus Size", to: "/" },
  { label: "New Arrivals", to: "/" },
  { label: "Sale", to: "/" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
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
            <button aria-label="Search" className="p-2">
              <Search className="h-5 w-5" />
            </button>
          </div>
          <Link to="/" className="font-serif text-xl tracking-[0.08em] font-medium">
            MO<span className="text-gold">.</span>FASHIONS
          </Link>
          <div className="flex items-center gap-0">
            <button aria-label="Wishlist" className="p-2">
              <Heart className="h-5 w-5" />
            </button>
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

        {/* Desktop row — three column grid keeps logo truly centered */}
        <div className="hidden md:grid h-20 items-center grid-cols-[1fr_auto_1fr] gap-8">
          <nav className="flex items-center gap-7 justify-start">
            {nav.slice(0, 3).map((n) => (
              <Link
                key={n.label}
                to={n.to}
                className="text-[0.72rem] tracking-[0.2em] uppercase font-medium hover:text-gold transition-colors whitespace-nowrap"
              >
                {n.label}
              </Link>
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
                <Link
                  key={n.label}
                  to={n.to}
                  className="text-[0.72rem] tracking-[0.2em] uppercase font-medium hover:text-gold transition-colors whitespace-nowrap"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-1 pl-2 border-l border-border">
              <button aria-label="Search" className="p-2 hover:text-gold transition-colors">
                <Search className="h-[18px] w-[18px]" />
              </button>
              <button aria-label="Account" className="p-2 hover:text-gold transition-colors">
                <User className="h-[18px] w-[18px]" />
              </button>
              <button aria-label="Wishlist" className="p-2 hover:text-gold transition-colors">
                <Heart className="h-[18px] w-[18px]" />
              </button>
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

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] md:hidden transition ${open ? "visible" : "invisible"}`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[86%] max-w-sm bg-background shadow-elegant transition-transform duration-500 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 h-16 border-b border-border">
            <span className="font-serif text-xl">
              MO<span className="text-gold">.</span>FASHIONS
            </span>
            <button onClick={() => setOpen(false)} aria-label="Close">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="p-5 flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm tracking-[0.18em] uppercase font-medium border-b border-border"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="py-3 text-sm tracking-[0.18em] uppercase font-medium border-b border-border"
            >
              Bag ({count})
            </Link>
          </div>
        </aside>
      </div>
    </header>
  );
}
