import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Dining from "@/components/Dining";
import Spa from "@/components/Spa";
import Showcase from "@/components/Showcase";
import Events from "@/components/Events";
import Connect from "@/components/Connect";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import OurHotels from "@/components/OurHotels";

export default function Home() {
  return (
    <main>
      <Hero header={<Header />} />
      <About />
      <Rooms />
      <Dining />
      <Spa />
      <Showcase />
      <Events />
      <Connect />
      <Newsletter />
      <Footer />
      <OurHotels />
    </main>
  );
}
