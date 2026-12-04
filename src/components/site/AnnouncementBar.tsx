import { useStore } from "@/lib/store";

export function AnnouncementBar() {
  const messages = useStore().settings.announcements.filter(Boolean);
  if (!messages.length) return null;
  const loop = [...messages, ...messages];
  return (
    <div className="bg-ink text-primary-foreground overflow-hidden">
      <div className="flex whitespace-nowrap marquee py-2.5">
        {loop.map((m, i) => (
          <span
            key={i}
            className="mx-8 text-[0.68rem] tracking-[0.22em] uppercase font-medium"
          >
            {m} <span className="mx-8 text-gold">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
