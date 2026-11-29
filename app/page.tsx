import { ScrubScope } from "@/components/motion/ScrubScope";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { Contact } from "@/components/sections/Contact";

// Rhythm: dark hero (numbers strip inside, one screen), light about band, dark education track, light
// skills band, dark work band, magenta contact block.
export default function Home() {
  return (
    <ScrubScope>
      <Hero />
      <About />
      <Education />
      <Skills />
      <Work />
      <Contact />
    </ScrubScope>
  );
}
