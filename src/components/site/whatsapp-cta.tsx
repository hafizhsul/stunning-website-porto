import { MessageCircle } from "lucide-react";
import { WHATSAPP_MESSAGE } from "@/data/content";

export function WhatsAppCta() {
  return (
    <a
      href={WHATSAPP_MESSAGE}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform hover:-translate-y-0.5 hover:shadow-xl motion-reduce:transition-none"
    >
      <MessageCircle className="size-6 fill-current" />
    </a>
  );
}