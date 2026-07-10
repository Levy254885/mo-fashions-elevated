import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, contentHead } from "@/components/site/ContentPage";

export const Route = createFileRoute("/returns")({
  head: () => contentHead("Returns & Exchanges", "7-day exchanges on unworn pieces with tags. Intimates and shapewear are final sale for hygiene.", "/returns"),
  component: () => (
    <ContentPage eyebrow="Care" title="Returns & exchanges"
      lead="We want you to love every piece. If the fit isn't right, we'll exchange it within 7 days.">
      <h2>Our policy</h2>
      <ul>
        <li>Exchange within 7 days of delivery for a different size or store credit.</li>
        <li>Item must be unworn, unwashed, and tags attached.</li>
        <li>For hygiene reasons, briefs, thongs and bras are final sale — please size carefully or WhatsApp for help.</li>
        <li>Sale items are final sale.</li>
      </ul>
      <h2>How to exchange</h2>
      <p>Message us on WhatsApp with your order number and preferred replacement. We'll arrange collection or an in-store swap.</p>
    </ContentPage>
  ),
});
