import About from '@/components/sections/About';
import Certifications from '@/components/sections/Certifications';
import Contact from '@/components/sections/Contact';
import Education from '@/components/sections/Education';
import Hero from '@/components/sections/Hero';
import ProjectsSection from '@/components/sections/ProjectsSection';
import Techs from '@/components/sections/Techs';

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <About />
      <Education />
      <Techs />
      <Certifications />
      <Contact />
    </>
  );
}
