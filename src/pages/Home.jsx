import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import Collections from "../components/sections/Collections";
import About from "../components/sections/About";
import Gallery from "../components/sections/Gallery";
import Contact from "../components/sections/Contact";
import FeaturedProducts from "../components/sections/FeaturedProducts";
import WhatsAppButton from "../components/ui/WhatsAppButton";

function Home({ language, setLanguage }) {
  return (
    <>
      <Navbar language={language} setLanguage={setLanguage} />
      <Hero language={language} />
      <Collections language={language} />
      <FeaturedProducts />
      <About language={language} />
      <Gallery language={language} />
      <Contact language={language} />
      <Footer language={language} />
      <WhatsAppButton language={language} />
    </>
  );
}

export default Home;