import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Projects from "@/components/Projects";

export default function Home() {
  return <main id="main">
    <Hero />
    <Projects />
    <div className="bio">
      <About /><Experience /><Skills /><Education />
    </div>
  </main>;
}
