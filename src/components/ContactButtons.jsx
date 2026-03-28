import { Phone, MessageCircle } from "lucide-react";

const ContactButtons = () => {
  return (
    <div className="fixed bottom-5 right-5 flex flex-col items-center gap-3 z-50">

      {/* CALL BUTTON */}
      <a
        href="tel:+919999999999"
        className="
          bg-blue-500 text-white 
          p-4 rounded-full 
          shadow-lg 
          hover:scale-110 hover:bg-blue-600
          transition duration-300
        "
      >
        <Phone size={22} />
      </a>

      {/* WHATSAPP BUTTON */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="
          bg-green-500 text-white 
          p-4 rounded-full 
          shadow-lg 
          hover:scale-110 hover:bg-green-600
          transition duration-300
        "
      >
        <MessageCircle size={22} />
      </a>

    </div>
  );
};

export default ContactButtons;