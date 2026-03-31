import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Mission from "../components/Mission";
import Services from "../components/Services";
import Company from "../components/Company";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Mission />
        <Services />
        <Company />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
