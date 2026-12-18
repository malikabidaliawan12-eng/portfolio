import Hero from "./sections/Hero";
import PortraitStage from "./sections/PortraitStage";
import About from "./sections/About";
import Tools from "./sections/Tools";
import Experience from "./sections/Experience";
import Services from "./sections/Services";
import Projects from "./sections/Projects";
import Websites from "./sections/Websites";
import Reviews from "./sections/Reviews";
import Contact from "./sections/Contact";
import * as content from "@/content/home";

// Home page: sections in design order, filled with the content in src/content/home.ts
export default function Home() {
  return (
    <main>
      <Hero {...content.hero} />
      <PortraitStage>
        <div id="about">
          <About {...content.about} />
          <Tools {...content.tools} />
          <Experience {...content.experience} />
        </div>
        <Services {...content.services} />
      </PortraitStage>
      <Projects {...content.projects} />
      <Websites {...content.websites} />
      <Reviews {...content.reviews} />
      <Contact {...content.contact} />
    </main>
  );
}
