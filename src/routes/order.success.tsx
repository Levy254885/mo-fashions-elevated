import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { z } from "zod";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/order/success")({
  component: SuccessPage,
  validateSearch: z.object({ id: z.string().optional() }),
  head: () => ({ meta: [{ title: "WhatsApp Order — MO Fashions Kenya" }, { name: "robots", content: "noindex, nofollow" }] }),
});

function SuccessPage() {
  const { id } = Route.useSearch();
  return <><AnnouncementBar/><Header/><main className="min-h-[70vh] grid place-items-center px-6 py-24 bg-beige/40"><div className="max-w-lg text-center"><div className="mx-auto h-14 w-14 rounded-full bg-gold/20 grid place-items-center"><MessageCircle className="h-7 w-7 text-ink"/></div><p className="eyebrow text-gold mt-6">WhatsApp order</p><h1 className="font-serif text-4xl md:text-5xl mt-3">Your order request is ready.</h1><p className="mt-4 text-sm text-muted-foreground">Send your pre-filled WhatsApp message to our team. We’ll confirm availability, delivery, and payment directly with you.</p>{id && <p className="mt-4 text-sm">Reference: <span className="font-medium">{id}</span></p>}<a href={whatsappUrl("Hi MO Fashions Kenya, I would like help with my order.")} target="_blank" rel="noopener noreferrer" className="btn-luxe mt-8 inline-flex items-center gap-2"><MessageCircle className="h-4 w-4"/>Chat on WhatsApp</a><p className="mt-6"><Link to="/" className="btn-luxe-outline">Continue Shopping</Link></p></div></main><Footer/></>;
}
