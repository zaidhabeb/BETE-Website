import { MessageCircle } from "lucide-react";

function WhatsAppButton({ language }) {
  const text = {
    he: "דברו איתנו",
    ar: "تواصل معنا",
    en: "Chat with us",
  };

  return (
    <a
      href="https://wa.me/97255264424"
      target="_blank"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-4 font-bold text-white shadow-xl transition hover:scale-105"
    >
      <MessageCircle size={22} />
      <span className="hidden sm:inline">{text[language]}</span>
    </a>
  );
}

export default WhatsAppButton;