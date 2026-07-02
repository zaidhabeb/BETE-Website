import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { translations } from "../../data/translations";
import Button from "../ui/Button";

function Navbar({ language, setLanguage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = translations[language];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#collections", label: t.nav.collections },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-black/90 shadow-lg backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-white">
        <a href="#home" className="text-3xl font-black tracking-[0.25em]">
          BETE
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/80 transition hover:text-[#C9A96E]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm text-white outline-none"
          >
            <option className="text-black" value="he">HE</option>
            <option className="text-black" value="ar">AR</option>
            <option className="text-black" value="en">EN</option>
          </select>

          <Button href="https://wa.me/972500000000">
            {t.nav.whatsapp}
          </Button>
        </div>

        <button onClick={() => setOpen(!open)} className="lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-black px-6 py-6 text-white lg:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-full px-3 py-2 text-black"
            >
              <option value="he">עברית</option>
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </select>

            <Button href="https://wa.me/972500000000">
              {t.nav.whatsapp}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;