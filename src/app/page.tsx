import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedGames from "@/components/FeaturedGames";
import OtherProjects from "@/components/OtherProjects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedGames />
      <OtherProjects />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
