function About({ language }) {
  const content = {
    he: {
      title: "אודות BETE",
      text: "BETE מתמחה בריהוט ביתי ומוצרי עיצוב לבית, עם דגש על איכות, שירות אישי ועיצוב מודרני שמתאים לכל בית.",
      points: ["איכות גבוהה", "עיצוב יוקרתי", "שירות אישי", "מגוון רחב"],
    },
    ar: {
      title: "من نحن",
      text: "BETE متخصصة في الأثاث المنزلي والمفروشات، مع التركيز على الجودة، التصميم العصري والخدمة الشخصية.",
      points: ["جودة عالية", "تصميم فاخر", "خدمة شخصية", "تشكيلة واسعة"],
    },
    en: {
      title: "About BETE",
      text: "BETE specializes in home furniture and decor, focusing on quality, modern design and personal service.",
      points: ["High Quality", "Luxury Design", "Personal Service", "Wide Selection"],
    },
  };

  const t = content[language];

  return (
    <section id="about" className="bg-[#0D0D0D] px-6 py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-3 text-sm tracking-[0.4em] text-[#C9A96E]">
            BETE
          </p>
          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            {t.title}
          </h2>
          <p className="text-lg leading-9 text-white/75">
            {t.text}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {t.points.map((point) => (
            <div
              key={point}
              className="rounded-3xl border border-white/10 bg-white/5 p-8"
            >
              <div className="mb-5 h-10 w-10 rounded-full bg-[#C9A96E]" />
              <h3 className="text-xl font-bold">{point}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;