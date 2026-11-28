import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Services } from "@/components/Services";
import { Skills } from "@/components/Skills";
import { StackMarquee } from "@/components/StackMarquee";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <StackMarquee />
        <About />
        <Services />
        <Experience />
        <Work />
        <Skills />
        <Credentials />
      </main>
      <Contact />
    </>
  );
}
