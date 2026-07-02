function Footer({ language }) {
  const text = {
    he: {
      rights: "כל הזכויות שמורות",
      links: "קישורים",
    },
    ar: {
      rights: "جميع الحقوق محفوظة",
      links: "روابط",
    },
    en: {
      rights: "All rights reserved",
      links: "Links",
    },
  };

  const t = text[language];

  return (
    <footer className="bg-black px-6 py-10 text-white border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-black tracking-[0.25em]">BETE</h2>
          <p className="mt-2 text-white/60">أثاث منزلي ومفروشات</p>
        </div>

        <div className="flex gap-6 text-sm text-white/70">
          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="text-sm text-white/50">
          © 2026 BETE. {t.rights}
        </p>
      </div>
    </footer>
  );
}

export default Footer;