import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, contentHead } from "@/components/site/ContentPage";
import { ContactEmail } from "@/components/site/ContactEmail";

export const Route = createFileRoute("/contact")({
  head: () => contentHead("Contact", "Reach MO Fashions Kenya — WhatsApp +254 725 774 398, visit Sawa Mall Nairobi, or email mofashionske2@gmail.com.", "/contact"),
  component: () => (
    <ContentPage eyebrow="Get in touch" title="We're here to help"
      lead="Styling advice, order help, wholesale — we usually reply within an hour on WhatsApp.">
      <h2>WhatsApp (fastest)</h2>
      <p><a href="https://wa.me/254725774398">+254 725 774 398</a> · Mon–Sat, 9:00 AM – 8:00 PM</p>
      <h2>Store</h2>
      <p>Sawa Mall, Shop G24<br/>Moi Avenue, Nairobi CBD<br/>Mon–Sat · 9:00 AM – 7:30 PM</p>
      <h2>Email</h2>
      <p><ContactEmail /></p>
      <h2>Follow</h2>
      <ul><li>Instagram — @mofashionskenya</li><li>TikTok — @mofashionskenya</li><li>Facebook — MO Fashions Kenya</li></ul>
    </ContentPage>
  ),
});
