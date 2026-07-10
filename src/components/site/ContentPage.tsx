import type { ReactNode } from "react";
import { AnnouncementBar } from "./AnnouncementBar";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";

export function ContentPage({
  eyebrow, title, lead, children,
}: { eyebrow: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <>
      <AnnouncementBar /><Header />
      <main className="bg-background">
        <div className="mx-auto max-w-3xl px-5 md:px-8 py-14 md:py-20">
          <div className="text-center mb-10 md:mb-14">
            <p className="eyebrow text-muted-foreground">{eyebrow}</p>
            <h1 className="font-serif text-4xl md:text-5xl mt-3">{title}</h1>
            {lead && <p className="mt-4 text-base text-muted-foreground max-w-xl mx-auto">{lead}</p>}
          </div>
          <article className="prose prose-neutral max-w-none [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:mt-10 [&_h2]:mb-3 [&_h3]:font-medium [&_h3]:text-lg [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-foreground/80 [&_li]:text-sm [&_li]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:underline">
            {children}
          </article>
        </div>
      </main>
      <Footer /><WhatsAppFab />
    </>
  );
}

export function contentHead(title: string, description: string, path: string) {
  return {
    meta: [
      { title: `${title} — MO Fashions Kenya` },
      { name: "description", content: description.slice(0, 158) },
      { property: "og:title", content: title },
      { property: "og:description", content: description.slice(0, 158) },
      { property: "og:url", content: path },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
