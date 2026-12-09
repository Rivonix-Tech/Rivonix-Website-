import Nav from "@/components/home/Nav";
import Hero from "@/components/home/Hero";
import Premise from "@/components/home/Premise";
import Chapters from "@/components/home/Chapters";
import Work from "@/components/home/Work";
import Process from "@/components/home/Process";
import Packages from "@/components/home/Packages";
import Faq from "@/components/home/Faq";
import Brief from "@/components/home/Brief";
import Motion from "@/components/home/Motion";
import WhatsApp from "@/components/home/WhatsApp";

export default function Home() {
  return (
    <div id="top" className="cx">
      {/* film grain over the hero (ThreeUI layering) */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
      </svg>
      <Nav />
      <WhatsApp />
      <main className="mn">
        {/* the hero stays pinned only while the next section slides over it */}
        <div className="pin"><Hero /><Premise /></div>
        <Chapters />
        <Work />
        <Process />
        <Packages />
        <Faq />
        <Brief />
      </main>
      <Motion />
    </div>
  );
}
