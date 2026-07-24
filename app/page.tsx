import About from "@/components/About";
import AIJourney from "@/components/AIJourney";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LifeMoments from "@/components/LifeMoments";
import Navbar from "@/components/Navbar";
import ThingsILove from "@/components/ThingsILove";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <LifeMoments />
        <ThingsILove />
        <AIJourney />
      </main>
      <Footer />
    </>
  );
}
