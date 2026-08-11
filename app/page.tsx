import GlassHero from "@/components/glass-hero";
import About from "@/components/about";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import Certifications from "@/components/certifications";
import Leadership from "@/components/leadership";
import Contests from "@/components/contests";
import Contact from "@/components/contact";
import More from "@/components/more";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#edf5ff] text-[#0d1117]">
      <GlassHero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Leadership />
      <Contests />
      <Contact />
      <More />
      <Footer />
    </main>
  );
}
