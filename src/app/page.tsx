import { About } from "@/components/sections/About";
import { Activities } from "@/components/sections/Activities";
import { Certificates } from "@/components/sections/Certificates";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Projects } from "@/components/sections/Projects";
import { RoleFit } from "@/components/sections/RoleFit";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <RoleFit />
        <Education />
        <Skills />
        <Experience />
        <Activities />
        <Projects />
        <Certificates />
        <Contact />
      </main>
    </>
  );
}
