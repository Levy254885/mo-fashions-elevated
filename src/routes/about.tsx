import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, contentHead } from "@/components/site/ContentPage";

export const Route = createFileRoute("/about")({
  head: () => contentHead("About", "MO Fashions Kenya crafts premium shapewear, bras and activewear designed for every East African curve. Rooted in Nairobi, worn nationwide.", "/about"),
  component: () => (
    <ContentPage eyebrow="Our Story" title="Shape your confidence"
      lead="MO Fashions Kenya is Nairobi's home of premium shapewear, bras and activewear — engineered for every East African curve.">
      <p>MO Fashions Kenya was born from a simple belief: every woman deserves premium foundation pieces that make her feel powerful in her own skin. From our flagship at Sawa Mall on Moi Avenue, we curate and design pieces that sculpt, support and celebrate the shape you already are.</p>
      <h2>What we stand for</h2>
      <ul>
        <li><strong>Every curve.</strong> Extended sizing from XS through 5XL across our core styles.</li>
        <li><strong>Quality that lasts.</strong> Second-skin performance fabric, flatlock seams and no-roll waistbands.</li>
        <li><strong>Local first.</strong> Free WhatsApp styling, M-Pesa checkout, nationwide delivery.</li>
      </ul>
      <h2>Visit us</h2>
      <p>Sawa Mall, Shop G24 · Moi Avenue, Nairobi CBD. Mon–Sat, 9:00 AM – 7:30 PM. Personal fittings on request.</p>
    </ContentPage>
  ),
});
