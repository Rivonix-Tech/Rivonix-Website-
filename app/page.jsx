import Effects from "@/components/Effects";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import Services from "@/components/Services";
import Marketing from "@/components/Marketing";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import { Marquee, Process, About, Faqs, Footer, WhatsAppFloat } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Effects />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Showcase />
        <Services />
        <Marketing />
        <Work />
        <Process />
        <About />
        <Faqs />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
