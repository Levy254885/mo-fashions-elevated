import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

import { useStore } from "@/lib/store";

export function WhatsAppFab() {
  const { whatsapp } = useStore().settings.contact;
  return <a href={whatsappUrl("Hi MO Fashions Kenya, I have a question about your products.", whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Chat with MO Fashions on WhatsApp" className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-success text-white shadow-elegant flex items-center justify-center hover:scale-105 transition-transform"><MessageCircle className="h-6 w-6"/></a>;
}
