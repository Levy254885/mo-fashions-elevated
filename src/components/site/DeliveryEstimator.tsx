import { Truck, Package, Home, CheckCircle2 } from "lucide-react";
import { estimateDelivery } from "@/lib/counties";
import { fmtKsh } from "@/lib/cart";

export function DeliveryEstimator({
  county,
  subtotal,
  compact = false,
}: {
  county: string;
  subtotal: number;
  compact?: boolean;
}) {
  const est = estimateDelivery(county);
  const freeShippingThreshold = 5000;
  const qualifiesFree = subtotal >= freeShippingThreshold;
  const shippingFee = qualifiesFree ? 0 : est.fee;

  return (
    <div className={`border border-border bg-beige/40 ${compact ? "p-4" : "p-5"}`}>
      <div className="flex items-center gap-2 mb-3">
        <Truck className="h-4 w-4 text-gold" />
        <p className="eyebrow">Delivery to {est.name}</p>
      </div>

      <p className="text-sm">
        <span className="font-medium">Estimated arrival:</span>{" "}
        <span>{est.range}</span>
      </p>
      <p className="text-xs text-muted-foreground mt-1">
        {est.zone} · {shippingFee === 0 ? "Free shipping" : `${fmtKsh(shippingFee)} shipping`}
        {!qualifiesFree && subtotal > 0 && (
          <> · Add {fmtKsh(freeShippingThreshold - subtotal)} for free delivery</>
        )}
      </p>

      {/* Progress rail */}
      <ol className="mt-4 grid grid-cols-4 gap-2" aria-label="Delivery steps">
        {[
          { label: "Ordered", icon: CheckCircle2, done: true },
          { label: "Packed", icon: Package, done: false },
          { label: "Dispatched", icon: Truck, done: false },
          { label: "Delivered", icon: Home, done: false },
        ].map((s, idx, arr) => (
          <li key={s.label} className="relative flex flex-col items-center text-center">
            <div
              className={`h-8 w-8 grid place-items-center rounded-full border ${
                s.done ? "bg-ink text-white border-ink" : "bg-background border-border text-muted-foreground"
              }`}
            >
              <s.icon className="h-4 w-4" strokeWidth={1.5} />
            </div>
            <span className="mt-1.5 text-[0.6rem] tracking-[0.14em] uppercase font-medium">
              {s.label}
            </span>
            {idx < arr.length - 1 && (
              <span className="absolute top-4 left-[calc(50%+16px)] right-[calc(-50%+16px)] h-px bg-border" />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
