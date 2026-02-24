import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import TheZaikaZaidaWay from "./components/TheZaikaZaidaWay/TheZaikaZaidaWay";
import MenuSection from "./components/MenuSection/MenuSection";
import OurServices from "./components/OurServices/OurServices";
import ChefSection from "./components/ChefSection/ChefSection";
import SpecialDishes from "./components/SpecialDishes/SpecialDishes";
import BlogSection from "./components/BlogSection/BlogSection";
import ContactCtaSection from "./components/ContactCtaSection/ContactCtaSection";

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <TheZaikaZaidaWay />
      <MenuSection />
      <OurServices />
      <ChefSection />
      <SpecialDishes />
      <BlogSection/>
      <ContactCtaSection/>
    </div>
  );
}
