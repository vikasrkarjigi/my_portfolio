import { ChatWidget } from "@/components/chat/chat-widget";
import { CommandPalette } from "@/components/layout/command-palette";
import { Footer } from "@/components/layout/footer";
import { Nav } from "@/components/layout/nav";
import { Providers } from "@/components/providers";
import { About } from "@/components/sections/about";
import { Awards } from "@/components/sections/awards";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Toolbox } from "@/components/sections/toolbox";

export default function Home() {
  return (
    <Providers>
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
      <ChatWidget />
      <CommandPalette />
    </Providers>
  );
}
