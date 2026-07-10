import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, contentHead } from "@/components/site/ContentPage";

export const Route = createFileRoute("/shipping")({
  head: () => contentHead("Shipping & Delivery", "Free delivery over KSh 5,000. Nairobi metro same/next day, upcountry 2–4 business days. M-Pesa & cash on delivery.", "/shipping"),
  component: () => (
    <ContentPage eyebrow="Delivery" title="Shipping & delivery"
      lead="Fast, tracked delivery nationwide. Free over KSh 5,000.">
      <h2>Delivery times</h2>
      <ul>
        <li><strong>Nairobi metro:</strong> Same-day (order by 1 PM) or next business day — KSh 200.</li>
        <li><strong>Major towns (Mombasa, Kisumu, Nakuru, Eldoret):</strong> 1–2 business days — KSh 350.</li>
        <li><strong>Upcountry & rural:</strong> 2–4 business days — KSh 500–600.</li>
      </ul>
      <h2>Free delivery</h2>
      <p>Free standard delivery on all orders over KSh 5,000, anywhere in Kenya.</p>
      <h2>Tracking</h2>
      <p>You'll receive a WhatsApp confirmation when your order ships, with a tracking link if applicable.</p>
      <h2>East Africa</h2>
      <p>Shipping to Uganda, Tanzania and Rwanda available on request via WhatsApp.</p>
    </ContentPage>
  ),
});
