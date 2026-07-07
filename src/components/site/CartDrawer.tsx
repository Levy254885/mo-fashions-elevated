import { Link } from "@tanstack/react-router";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useEffect } from "react";
import { useCart, fmtKsh } from "@/lib/cart";

export function CartDrawer() {
  const { isOpen, setOpen, detailed, subtotal, setQty, remove, count } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className={`fixed inset-0 z-[70] ${isOpen ? "visible" : "invisible pointer-events-none"}`}>
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        className={`absolute right-0 top-0 h-full w-full sm:w-[440px] bg-background shadow-elegant transition-transform duration-500 flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-border shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            <span className="eyebrow">Your Bag ({count})</span>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        {detailed.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-4">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" strokeWidth={1} />
            <p className="font-serif text-2xl">Your bag is empty</p>
            <p className="text-sm text-muted-foreground">
              Discover our signature shapewear and activewear edit.
            </p>
            <button onClick={() => setOpen(false)} className="btn-luxe mt-2">
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {detailed.map((i) => (
                <div key={`${i.id}-${i.size ?? ""}`} className="flex gap-4">
                  <img
                    src={i.product.image}
                    alt={i.product.name}
                    className="w-20 h-24 object-cover bg-beige shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex justify-between gap-2">
                      <h4 className="text-sm font-medium truncate">{i.product.name}</h4>
                      <button
                        onClick={() => remove(i.id, i.size)}
                        aria-label="Remove"
                        className="text-muted-foreground hover:text-ink shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {i.size && (
                      <p className="text-xs text-muted-foreground mt-0.5">Size: {i.size}</p>
                    )}
                    <p className="text-sm mt-1">{fmtKsh(i.product.price)}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-border">
                        <button
                          onClick={() => setQty(i.id, i.qty - 1, i.size)}
                          className="h-8 w-8 grid place-items-center hover:bg-beige"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{i.qty}</span>
                        <button
                          onClick={() => setQty(i.id, i.qty + 1, i.size)}
                          className="h-8 w-8 grid place-items-center hover:bg-beige"
                          aria-label="Increase"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm font-medium">
                        {fmtKsh(i.product.price * i.qty)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border px-6 py-5 space-y-4 shrink-0 bg-background">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{fmtKsh(subtotal)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Shipping and taxes calculated at checkout.
              </p>
              <div className="flex flex-col gap-2">
                <Link
                  to="/checkout"
                  onClick={() => setOpen(false)}
                  className="btn-luxe w-full"
                >
                  Checkout · {fmtKsh(subtotal)}
                </Link>
                <Link
                  to="/cart"
                  onClick={() => setOpen(false)}
                  className="btn-luxe-outline w-full"
                >
                  View Bag
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
