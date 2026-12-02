import { Header } from "@/src/components/Header";
import { Hero } from "@/src/components/Hero";
import { Work } from "@/src/components/Work";
import { About } from "@/src/components/About";
import { Experience } from "@/src/components/Experience";
import { Community } from "@/src/components/Community";
import { Contact } from "@/src/components/Contact";
import { Footer } from "@/src/components/Footer";
import { ScrollReveal } from "@/src/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <ScrollReveal>
          <Work />
        </ScrollReveal>
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <ScrollReveal>
          <Experience />
        </ScrollReveal>
        <ScrollReveal>
          <Community />
        </ScrollReveal>
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
