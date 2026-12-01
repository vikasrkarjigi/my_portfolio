import { Chat } from "@/components/chat";
import { CommandPalette } from "@/components/command-palette";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Projects } from "@/components/projects";
import { About, Awards, Contact, Footer, Toolbox } from "@/components/sections";
import { LensProvider } from "@/components/ui";

export default function Home() {
  return (
    <LensProvider>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Awards />
        <About />
        <Toolbox />
        <Contact />
      </main>
      <Footer />
      <Chat />
      <CommandPalette />
    </LensProvider>
  );
}
