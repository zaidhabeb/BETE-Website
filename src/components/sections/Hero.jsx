import { translations } from "../../data/translations";
import Button from "../ui/Button";
import heroImage from "../../assets/images/hero.jpg";

function Hero({ language }) {
  const t = translations[language];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      <img
        src={heroImage}
        alt="BETE furniture"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-24 text-center">
        <div className="max-w-4xl">
          <p className="mb-5 text-lg tracking-[0.35em] text-[#C9A96E]">
            {t.hero.subtitle}
          </p>

          <h1 className="mb-6 text-6xl font-black tracking-[0.25em] md:text-8xl">
            {t.hero.title}
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-xl leading-9 text-white/85 md:text-2xl">
            {t.hero.text}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="#collections">
              {t.hero.primary}
            </Button>

            <Button
              href="https://wa.me/972500000000"
              variant="outline"
            >
              {t.hero.secondary}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;