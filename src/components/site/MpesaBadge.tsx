import mpesa from "@/assets/mpesa-logo.jpg";

export function MpesaLogo({ className = "h-6" }: { className?: string }) {
  return (
    <img
      src={mpesa}
      alt="M-Pesa"
      className={`${className} w-auto object-contain rounded-full`}
      loading="lazy"
    />
  );
}
