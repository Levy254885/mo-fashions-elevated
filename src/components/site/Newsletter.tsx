import { useStore } from "@/lib/store";

export function Newsletter() {
  const { newsletter } = useStore().settings;
  if (!newsletter.enabled) return null;
  return (
    <section className="bg-beige py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="eyebrow text-muted-foreground">The MO List</p>
        <h2 className="font-serif text-3xl md:text-5xl mt-3">
          {newsletter.title}
        </h2>
        <p className="mt-4 text-muted-foreground">
          {newsletter.text}
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            placeholder="Your email address"
            className="flex-1 bg-white border border-border px-4 py-3 text-sm focus:outline-none focus:border-ink"
          />
          <button type="submit" className="btn-luxe">Subscribe</button>
        </form>
        <p className="mt-4 text-xs text-muted-foreground">
          By signing up you agree to receive marketing emails. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
