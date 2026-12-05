import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, contentHead } from "@/components/site/ContentPage";
import { ContactEmail } from "@/components/site/ContactEmail";

export const Route = createFileRoute("/privacy")({
  head: () => contentHead("Privacy Policy", "How MO Fashions Kenya collects, uses and safeguards your personal information.", "/privacy"),
  component: () => (
    <ContentPage eyebrow="Legal" title="Privacy policy"
      lead="This page is maintained by MO Fashions Kenya to explain how we handle personal information.">
      <h2>What we collect</h2>
      <p>Name, phone number, delivery address, email (optional), order history, and — if you pay via M-Pesa — the transaction reference. We do not store card numbers or M-Pesa PINs.</p>
      <h2>How we use it</h2>
      <ul><li>Processing and delivering your orders</li><li>Order confirmations and delivery updates</li><li>Customer support</li><li>Occasional marketing (only if you opt in)</li></ul>
      <h2>Sharing</h2>
      <p>We share the minimum necessary information with delivery couriers and payment processors (Safaricom M-Pesa). We do not sell your data.</p>
      <h2>Your rights</h2>
      <p>Contact <ContactEmail /> to access, correct or delete your data.</p>
      <h2>Cookies</h2>
      <p>We use essential cookies for cart and account functionality, and privacy-friendly analytics to improve the site.</p>
    </ContentPage>
  ),
});
