import { MessageCircle } from "lucide-react";
import { useCms } from "@/src/lib/cmsStore";

export function WhatsAppFloat() {
  const { profile } = useCms();
  return (
    <a
      href={profile.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-13 h-13 p-3.5 rounded-full bg-[#25D366] text-white shadow-xl hover:scale-110 transition-transform animate-float-bounce flex items-center justify-center"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
