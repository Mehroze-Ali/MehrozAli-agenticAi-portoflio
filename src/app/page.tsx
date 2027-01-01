import Contact from "@/components/Contact";
import { DrawerProvider } from "@/components/Drawer";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Neuris from "@/components/Neuris";
import Services from "@/components/Services";
import Backdrop from "@/components/phone/Backdrop";
import Work from "@/components/Work";

export default function Home() {
  return (
    <DrawerProvider>
      <a href="#main" className="fixed top-3 left-3 z-20 -translate-y-24 rounded-full bg-white px-5 py-3 text-ink focus:translate-y-0">Skip to content</a>
      <Backdrop />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Neuris />
        <Work />
        <Experience />
        <Services />
        <Education />
        <Contact />
      </main>
    </DrawerProvider>
  );
}
