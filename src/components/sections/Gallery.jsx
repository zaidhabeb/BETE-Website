import livingRoom from "../../assets/images/living-room.jpg";
import bedroom from "../../assets/images/bedroom.jpg";
import dining from "../../assets/images/dining.jpg";
import office from "../../assets/images/office.jpg";

function Gallery({ language }) {
  const title = {
    he: "הגלריה שלנו",
    ar: "معرض الصور",
    en: "Our Gallery",
  };

  const subtitle = {
    he: "השראה לעיצוב הבית",
    ar: "إلهام لتصميم المنزل",
    en: "Inspiration for Your Home",
  };

  const images = [
    livingRoom,
    bedroom,
    dining,
    office,
    livingRoom,
    bedroom,
  ];

  return (
    <section id="gallery" className="bg-black py-24 px-6 text-white">
      <div className="mx-auto max-w-7xl">

        <p className="text-center text-[#C9A96E] tracking-[0.35em] text-sm mb-3">
          GALLERY
        </p>

        <h2 className="text-center text-5xl font-bold mb-3">
          {title[language]}
        </h2>

        <p className="text-center text-white/70 mb-16">
          {subtitle[language]}
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {images.map((image, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-3xl"
            >
              <img
                src={image}
                alt=""
                className="h-[350px] w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Gallery;