import { FaWhatsapp } from "react-icons/fa";
import school from "../config/school";

function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${school.contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="
        fixed
        bottom-4 right-4
        md:bottom-6 md:right-6
        w-14 h-14
        md:w-16 md:h-16
        bg-green-500
        hover:bg-green-600
        text-white
        rounded-full
        shadow-2xl
        flex
        items-center
        justify-center
        transition-all
        duration-300
        hover:scale-110
        z-50
      "
    >
      <FaWhatsapp className="text-3xl md:text-4xl" />
    </a>
  );
}

export default WhatsAppButton;
