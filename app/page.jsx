import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Faqs from "@/components/Faqs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Testimonial, Why, WhatsAppFloat } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Services />
        <Portfolio />
        <Testimonial />
        <Why />
        <Faqs />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
