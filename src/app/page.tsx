import Header from "@/components/landing-page/header";
import Footer from "@/components/landing-page/footer";
import Hero from "@/components/landing-page/hero";
import About from "@/components/landing-page/about";
import Skills from "@/components/landing-page/skills";
import Projects from "@/components/landing-page/projects";
import Experience from "@/components/landing-page/experience";
import Testimonials from "@/components/landing-page/testimonials";
import Blog from "@/components/landing-page/blog";
import Services from "@/components/landing-page/services";
import Resume from "@/components/landing-page/resume";
import CTA from "@/components/landing-page/cta";
import Contact from "@/components/landing-page/contact";

export default function Home() {
  return (
    <div>
      <Header />
      <div className="pb-10 pt-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Blog />
        <Testimonials />
        <Services />
        <Resume />
        <CTA />
        <Contact />
      </div>
      <Footer />
    </div>
  );
}
