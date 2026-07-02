import { translations } from "../../data/translations";
import livingRoom from "../../assets/images/living-room.jpg";
import bedroom from "../../assets/images/bedroom.jpg";
import dining from "../../assets/images/dining.jpg";
import office from "../../assets/images/office.jpg";

function Collections({ language }) {
  const items = {
    he: [
      { title: "סלונים", image: livingRoom },
      { title: "חדרי שינה", image: bedroom },
      { title: "פינות אוכל", image: dining },
      { title: "ריהוט משרדי", image: office },
    ],
    ar: [
      { title: "غرف جلوس", image: livingRoom },
      { title: "غرف نوم", image: bedroom },
      { title: "غرف طعام", image: dining },
      { title: "أثاث مكتبي", image: office },
    ],
    en: [
      { title: "Living Rooms", image: livingRoom },
      { title: "Bedrooms", image: bedroom },
      { title: "Dining", image: dining },
      { title: "Office", image: office },
    ],
  };

  return (
    <section id="collections" className="bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-center text-sm tracking-[0.4em] text-[#C9A96E]">
          BETE COLLECTIONS
        </p>

        <h2 className="mb-14 text-center text-4xl font-bold md:text-5xl">
          {language === "he" && "הקולקציות שלנו"}
          {language === "ar" && "مجموعاتنا"}
          {language === "en" && "Our Collections"}
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items[language].map((item) => (
            <div
              key={item.title}
              className="group relative h-[360px] overflow-hidden rounded-3xl bg-neutral-900"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-110 group-hover:opacity-90"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-6 right-6 left-6">
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <div className="mt-4 h-[2px] w-16 bg-[#C9A96E]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Collections;