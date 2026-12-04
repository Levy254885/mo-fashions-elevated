import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartProvider } from "@/lib/cart";
import { CartDrawer } from "@/components/site/CartDrawer";
import { WishlistProvider } from "@/lib/wishlist";
import { StoreProvider } from "@/lib/store";
import { getStore, trackView } from "@/lib/store.functions";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MO Fashions Kenya — Premium Shapewear & Activewear" },
      {
        name: "description",
        content:
          "Shape Your Confidence. Kenya's premium destination for shapewear, waist trainers, bras and activewear. M-Pesa checkout, nationwide delivery.",
      },
      { name: "author", content: "MO Fashions Kenya" },
      { name: "theme-color", content: "#0f0f0f" },
      { property: "og:site_name", content: "MO Fashions Kenya" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_KE" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@mofashionskenya" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "MO Fashions Kenya",
          url: "/",
          logo: "/favicon.ico",
          description:
            "Premium shapewear, waist trainers, bras and activewear crafted for every curve. Based in Nairobi, Kenya.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Sawa Mall, Moi Avenue",
            addressLocality: "Nairobi",
            addressCountry: "KE",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+254725774398",
            contactType: "Customer Service",
            areaServed: "KE",
            availableLanguage: ["English", "Swahili"],
          },
          sameAs: ["https://wa.me/254725774398"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "MO Fashions Kenya",
          url: "/",
          potentialAction: {
            "@type": "SearchAction",
            target: "/shop?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": "/#business",
          name: "MO Fashions Kenya",
          image: "/favicon.ico",
          telephone: "+254725774398",
          priceRange: "KSh 999 – KSh 5,000",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Sawa Mall, Shop G24, Moi Avenue",
            addressLocality: "Nairobi",
            addressRegion: "Nairobi",
            addressCountry: "KE",
          },
          openingHoursSpecification: [{
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
            opens: "09:00", closes: "19:30",
          }],
          paymentAccepted: ["M-Pesa","Cash","Card"],
          areaServed: "Kenya",
        }),
      },
    ],
  }),
  loader: () => getStore(),
  staleTime: 30_000,
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const store = Route.useLoaderData();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    if (/^\/(admin|account|auth)/.test(pathname)) return;
    const slug = pathname.match(/^\/products\/([a-z0-9-]+)/)?.[1];
    void trackView({ data: {} }).catch(() => {});
    if (slug) void trackView({ data: { productId: slug } }).catch(() => {});
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider value={store}>
      <WishlistProvider>
        <CartProvider>
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
          <CartDrawer />
        </CartProvider>
      </WishlistProvider>
      </StoreProvider>
    </QueryClientProvider>
  );

}
