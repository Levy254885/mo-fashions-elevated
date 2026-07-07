const messages = [
  "Complimentary shipping on orders over KSh 5,000",
  "Pay with M-Pesa Till 902931",
  "New Season Drop — Shop Now",
  "Visit us at Sawa Mall, Shop G24 · Moi Avenue, Nairobi",
];

export function AnnouncementBar() {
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
