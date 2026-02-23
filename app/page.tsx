import Image from "next/image";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import TheZaikaZaidaWay from "./components/TheZaikaZaidaWay/TheZaikaZaidaWay";
import MenuSection from "./components/MenuSection/MenuSection";

export default function Home() {
  return (
    <div>
    <Header/>
    <Hero/> 
    <About/>
    <TheZaikaZaidaWay/>
    <MenuSection/>
    </div>
  );
}
