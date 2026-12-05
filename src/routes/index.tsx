import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { CategoryGrid } from "@/components/site/CategoryGrid";
import { BestSellerFeature } from "@/components/site/BestSellerFeature";
import { ProductGrid } from "@/components/site/ProductGrid";
import { ValueProps } from "@/components/site/ValueProps";
import { Testimonials } from "@/components/site/Testimonials";
import { Newsletter } from "@/components/site/Newsletter";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { PromoBanner } from "@/components/site/PromoBanner";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "MO Fashions Kenya — Premium Shapewear, Bras & Activewear" },
      {
        name: "description",
        content:
          "Shape Your Confidence. Kenya's home of premium shapewear, waist trainers, bras and activewear. M-Pesa checkout · Nationwide delivery · Sawa Mall, Nairobi.",
      },
      { property: "og:title", content: "MO Fashions Kenya — Shape Your Confidence" },
      {
        property: "og:description",
        content:
          "Premium shapewear, bras and activewear for every body. Shop online with M-Pesa or visit us at Sawa Mall, Moi Avenue, Nairobi.",
      },
      { property: "og:url", content: "/" },
      { name: "twitter:title", content: "MO Fashions Kenya — Shape Your Confidence" },
      { name: "twitter:description", content: "Premium shapewear, bras and activewear for every body." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <PromoBanner />
        <ValueProps />
        <CategoryGrid />
        <BestSellerFeature />
        <ProductGrid title="Best Sellers" eyebrow="Loved on repeat" />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
