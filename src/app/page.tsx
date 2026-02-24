import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import LeftDescription from "@/components/LeftDescription";
import HeroText from "@/components/HeroText";
import SlideCounter from "@/components/SlideCounter";
import ScrollIndicator from "@/components/ScrollIndicator";

export default function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Background />
      <Navbar />
      <LeftDescription />
      <HeroText />
      <SlideCounter />
      <ScrollIndicator />
    </div>
  );
}
