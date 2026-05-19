import { About } from "@/components/About";
import { Background } from "@/components/Background";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Portfolio } from "@/components/Portfolio";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Background />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
