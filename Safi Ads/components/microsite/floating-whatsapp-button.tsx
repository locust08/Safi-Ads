import { MessageCircleMore } from "lucide-react";

import { TrackedWhatsAppLink } from "@/components/analytics/tracked-whatsapp-link";
import { buildGenericWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsAppButton() {
  const whatsappUrl = buildGenericWhatsAppUrl();

  return (
    <TrackedWhatsAppLink
      ariaLabel="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-3 rounded-full border border-[#25D366]/25 bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-[0_22px_48px_-20px_rgba(37,211,102,0.7)] transition-transform hover:-translate-y-0.5 hover:bg-[#20bd5c] focus:outline-none focus:ring-2 focus:ring-[#25D366]/60 focus:ring-offset-2 md:bottom-8 md:right-8"
      href={whatsappUrl}
      location="floating_whatsapp_button"
    >
      <MessageCircleMore className="size-5" />
      <span className="hidden sm:inline">Contact Us</span>
    </TrackedWhatsAppLink>
  );
}
