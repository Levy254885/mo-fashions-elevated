import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, contentHead } from "@/components/site/ContentPage";

const faqs = [
  { q: "How long does delivery take?", a: "Nairobi is same or next business day; major towns 1–2 days; upcountry 2–4 days." },
  { q: "Do you accept M-Pesa?", a: "Yes. Pay via STK Push at checkout or send to Till 902931." },
  { q: "Can I return shapewear?", a: "For hygiene, intimates and briefs are final sale. All other pieces can be exchanged within 7 days if unworn." },
  { q: "Do you carry plus sizes?", a: "Yes, our Curve Love range runs L–5XL across bodysuits, briefs and leggings." },
  { q: "How do I know my size?", a: "See our Size Guide, or WhatsApp us with your measurements for a personal recommendation." },
  { q: "Do you ship outside Kenya?", a: "We arrange shipping to Uganda, Tanzania and Rwanda on request." },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...contentHead("FAQ", "Answers to common questions about sizing, delivery, M-Pesa payment, and returns at MO Fashions Kenya.", "/faq"),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    })}],
  }),
  component: () => (
    <ContentPage eyebrow="Help" title="Frequently asked questions">
      {faqs.map((f) => (<div key={f.q} className="border-b border-border py-5"><h3>{f.q}</h3><p className="mt-1 text-muted-foreground">{f.a}</p></div>))}
    </ContentPage>
  ),
});
