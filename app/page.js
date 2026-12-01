import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Extras from '../components/Extras';
import { Marquee, About, Skills, Services, Process, Footer } from '../components/Sections';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Services />
        <Process />
        <Projects />
      </main>
      <Footer />
      <Extras />
    </>
  );
}
