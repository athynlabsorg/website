import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Lab } from "@/components/sections/Lab";
import { Nav } from "@/components/sections/Nav";
import { Process } from "@/components/sections/Process";
import { Doors } from "@/components/sections/Doors";

export default function Home() {
  return (
    <div id="top">
      <Nav />
      <main>
        <Hero />
        <Doors />
        <Process />
        <About />
        <Lab />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
