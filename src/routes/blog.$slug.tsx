import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { getPost, posts } from "@/lib/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    const p = loaderData?.post;
    if (!p) return {};
    const url = `/blog/${params.slug}`;
    return {
      meta: [
        { title: `${p.title} — MO Fashions Kenya` },
        { name: "description", content: p.excerpt.slice(0, 158) },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: p.title },
        { name: "twitter:description", content: p.excerpt },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          datePublished: p.date,
          author: { "@type": "Organization", name: p.author },
          publisher: { "@type": "Organization", name: "MO Fashions Kenya" },
          description: p.excerpt,
          articleSection: p.tags.join(", "),
        }),
      }, {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "/" },
            { "@type": "ListItem", position: 2, name: "Journal", item: "/blog" },
            { "@type": "ListItem", position: 3, name: p.title, item: url },
          ],
        }),
      }],
    };
  },
  component: BlogPost,
  errorComponent: ({ error }) => (
    <div className="min-h-screen grid place-items-center p-6 text-center">
      <div>
        <h1 className="font-serif text-3xl">Something went wrong</h1>
        <p className="text-sm text-muted-foreground mt-2">{error.message}</p>
        <Link to="/blog" className="btn-luxe mt-6 inline-flex">Back to Journal</Link>
      </div>
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center p-6 text-center">
      <div>
        <h1 className="font-serif text-4xl">Post not found</h1>
        <Link to="/blog" className="btn-luxe mt-6 inline-flex">Back to Journal</Link>
      </div>
    </div>
  ),
});

function renderContent(md: string) {
  const blocks = md.split(/\n\n+/);
  return blocks.map((b, i) => {
    if (b.startsWith("## ")) return <h2 key={i}>{b.slice(3)}</h2>;
    if (b.startsWith("- ")) {
      const items = b.split("\n").filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
      return <ul key={i}>{items.map((it, n) => <li key={n} dangerouslySetInnerHTML={{ __html: linkify(it) }} />)}</ul>;
    }
    return <p key={i} dangerouslySetInnerHTML={{ __html: linkify(b) }} />;
  });
}

function linkify(s: string): string {
  // markdown-lite links + bold (data is authored by us in blog.ts — safe)
  return s
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="underline hover:text-gold">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function BlogPost() {
  const { post } = Route.useLoaderData();
  const others = posts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="bg-background">
        <article className="mx-auto max-w-3xl px-5 md:px-8 py-10 md:py-14">
          <Link to="/blog" className="inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase font-medium text-muted-foreground hover:text-ink">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
          </Link>
          <p className="eyebrow text-muted-foreground mt-8">{new Date(post.date).toLocaleDateString("en-KE", { month: "long", day: "numeric", year: "numeric" })} · {post.readTime}</p>
          <h1 className="font-serif text-4xl md:text-5xl mt-3">{post.title}</h1>
          <p className="mt-4 text-base text-muted-foreground">{post.excerpt}</p>

          <div className="mt-8 aspect-[16/9] bg-beige overflow-hidden">
            <img src={post.cover} alt={post.title} className="h-full w-full object-cover" />
          </div>

          <div className="prose prose-neutral max-w-none mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:text-[15px] [&_p]:leading-relaxed [&_p]:text-foreground/85 [&_p]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_li]:text-[15px] [&_li]:text-foreground/85">
            {renderContent(post.content)}
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((t: string) => (
              <span key={t} className="text-[0.65rem] tracking-[0.18em] uppercase border border-border px-2.5 py-1">{t}</span>
            ))}
          </div>
        </article>

        {others.length > 0 && (
          <section className="mx-auto max-w-[1200px] px-5 md:px-10 py-14 border-t border-border">
            <h2 className="font-serif text-2xl mb-6">Keep reading</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {others.map((p) => (
                <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group">
                  <div className="aspect-[4/3] overflow-hidden bg-beige">
                    <img src={p.cover} alt={p.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <h3 className="font-serif text-xl mt-3 group-hover:text-gold transition-colors">{p.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
