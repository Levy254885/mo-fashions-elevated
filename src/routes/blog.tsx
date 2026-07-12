import { createFileRoute, Link } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { posts } from "@/lib/blog";

export const Route = createFileRoute("/blog")({
  component: BlogIndex,
  head: () => ({
    meta: [
      { title: "The Journal — MO Fashions Kenya" },
      { name: "description", content: "Styling tips, fit guides and shapewear advice from Kenya's premium destination for shapewear, bras and activewear." },
      { property: "og:title", content: "The Journal — MO Fashions Kenya" },
      { property: "og:description", content: "Styling tips, fit guides and shapewear advice from MO Fashions Kenya." },
      { property: "og:url", content: "/blog" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
});

function BlogIndex() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="bg-background">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10 py-14 md:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow text-muted-foreground">The Journal</p>
            <h1 className="font-serif text-4xl md:text-5xl mt-3">Styling notes & fit guides</h1>
            <p className="mt-4 text-sm text-muted-foreground">Real advice from real women. From Nairobi to Mombasa.</p>
          </div>
          <div className="mt-12 md:mt-16 grid md:grid-cols-2 gap-8 md:gap-10">
            {posts.map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group">
                <div className="aspect-[4/3] overflow-hidden bg-beige">
                  <img src={p.cover} alt={p.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                </div>
                <div className="mt-4">
                  <p className="eyebrow text-muted-foreground">{new Date(p.date).toLocaleDateString("en-KE", { month: "long", day: "numeric", year: "numeric" })} · {p.readTime}</p>
                  <h2 className="font-serif text-2xl mt-2 group-hover:text-gold transition-colors">{p.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
