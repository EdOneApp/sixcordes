import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export default function WhatsAppChat() {
  return (
    <div className="sc-whatsapp">
      <a
        href={waLink("Bonjour Jiphi Music, je souhaite discuter avec vous.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Discuter avec Jiphi Music sur WhatsApp"
      >
        <MessageCircle size={17} />
        <span>Discuter sur WhatsApp</span>
      </a>
    </div>
  );
}
