function Contact({ language }) {
  const text = {
    he: {
      title: "צור קשר",
      subtitle: "השאירו פרטים ונחזור אליכם עם הצעה מותאמת",
      name: "שם מלא",
      phone: "טלפון",
      message: "מה אתם מחפשים?",
      send: "שליחת פנייה",
      whatsapp: "שליחה בוואטסאפ",
    },
    ar: {
      title: "تواصل معنا",
      subtitle: "اترك تفاصيلك وسنعود إليك بعرض مناسب",
      name: "الاسم الكامل",
      phone: "رقم الهاتف",
      message: "ما الذي تبحث عنه؟",
      send: "إرسال الطلب",
      whatsapp: "إرسال عبر واتساب",
    },
    en: {
      title: "Contact Us",
      subtitle: "Leave your details and we’ll get back to you with an offer",
      name: "Full Name",
      phone: "Phone",
      message: "What are you looking for?",
      send: "Send Request",
      whatsapp: "Send on WhatsApp",
    },
  };

  const t = text[language];

  return (
    <section id="contact" className="bg-[#0D0D0D] px-6 py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm tracking-[0.4em] text-[#C9A96E]">
            CONTACT
          </p>
          <h2 className="mb-5 text-4xl font-bold md:text-5xl">{t.title}</h2>
          <p className="text-lg text-white/70">{t.subtitle}</p>

          <div className="mt-10 space-y-4 text-white/80">
            <p>📞 047745502</p>
            <p>📍 BETE Furniture ein mahel</p>
            <p>📱 WhatsApp : 0505264424</p>
          </div>
        </div>

        <form className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <input
            placeholder={t.name}
            className="mb-4 w-full rounded-2xl bg-black/50 px-5 py-4 text-white outline-none border border-white/10"
          />

          <input
            placeholder={t.phone}
            className="mb-4 w-full rounded-2xl bg-black/50 px-5 py-4 text-white outline-none border border-white/10"
          />

          <textarea
            placeholder={t.message}
            rows="5"
            className="mb-5 w-full rounded-2xl bg-black/50 px-5 py-4 text-white outline-none border border-white/10"
          />

          <button
            type="button"
            className="w-full rounded-full bg-[#C9A96E] px-6 py-4 font-bold text-black transition hover:bg-white"
          >
            {t.send}
          </button>

          <a
            href="https://wa.me/972500000000"
            target="_blank"
            className="mt-4 block text-center text-[#C9A96E]"
          >
            {t.whatsapp}
          </a>
        </form>
      </div>
    </section>
  );
}

export default Contact;