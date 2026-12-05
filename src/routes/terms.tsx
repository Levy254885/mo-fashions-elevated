import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, contentHead } from "@/components/site/ContentPage";
import { ContactEmail } from "@/components/site/ContactEmail";

export const Route = createFileRoute("/terms")({
  head: () => contentHead("Terms of Service", "The terms that govern your use of MO Fashions Kenya and orders placed with us.", "/terms"),
  component: () => (
    <ContentPage eyebrow="Legal" title="Terms of service">
      <h2>Orders</h2>
      <p>By placing an order you confirm the items, delivery details and payment method are correct. We reserve the right to cancel orders in cases of pricing errors or stock outs, with a full refund.</p>
      <h2>Pricing & payment</h2>
      <p>Prices are in Kenyan Shillings, inclusive of VAT where applicable. Accepted payment methods: M-Pesa STK Push, M-Pesa Till 902931, cash on delivery (Nairobi metro only).</p>
      <h2>Delivery</h2>
      <p>Delivery times are estimates. Risk passes to you on delivery. Please inspect items on arrival.</p>
      <h2>Returns</h2>
      <p>See our Returns page. Statutory rights are unaffected.</p>
      <h2>Contact</h2>
      <p>MO Fashions Kenya, Sawa Mall, Moi Avenue, Nairobi. <ContactEmail /></p>
    </ContentPage>
  ),
});
