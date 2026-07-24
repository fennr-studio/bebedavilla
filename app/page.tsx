import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Showcase from "@/components/Showcase";
import Connect from "@/components/Connect";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero header={<Header />} />
      <About />
      {/* "Rooms" now presents the villa's 3 bedrooms / spaces. Dining, Spa,
          Events and Our Hotels sections were removed — a single rental villa
          has no restaurant, spa, event venue or sister properties. */}
      <Rooms />
      <Showcase />
      <Connect />
      <Newsletter />
      <Footer />
    </main>
  );
}
