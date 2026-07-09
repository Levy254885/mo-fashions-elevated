import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, MessageCircle } from "lucide-react";
import { z } from "zod";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/order/success")({
  component: SuccessPage,
  validateSearch: z.object({ id: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Order Received — MO Fashions Kenya" },
      { name: "description", content: "Thanks for shopping with MO Fashions Kenya." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function SuccessPage() {
  const { id } = Route.useSearch();
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-[70vh] grid place-items-center px-6 py-24 bg-beige/40">
        <div className="max-w-lg text-center">
          <div className="mx-auto h-14 w-14 rounded-full bg-gold/20 grid place-items-center">
            <Check className="h-7 w-7 text-ink" />
          </div>
          <p className="eyebrow text-gold mt-6">Order Received</p>
          <h1 className="font-serif text-4xl md:text-5xl mt-3">Thank you for your order.</h1>
          {id && (
            <p className="mt-4 text-sm text-muted-foreground">
              Order reference: <span className="font-medium text-ink tracking-wider">{id}</span>
            </p>
          )}
          <div className="mt-8 text-left border border-border bg-background p-6 space-y-3 text-sm">
            <p className="font-medium">Next steps</p>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
              <li>Complete payment to <span className="text-ink font-medium">M-Pesa Till 902931</span> (MO Fashions Kenya).</li>
              <li>Share the M-Pesa confirmation code via WhatsApp using the button below.</li>
              <li>We'll confirm and dispatch within 24 hours.</li>
            </ol>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/254700000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxe inline-flex items-center gap-2"
            >
              <MessageCircle className="h-4 w-4" /> Message us on WhatsApp
            </a>
            <Link to="/" className="btn-luxe-outline">Continue Shopping</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
