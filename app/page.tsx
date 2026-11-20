import About from '@/components/about/About';
import Certifications from '@/components/certifications/Certifications';
import Contact from '@/components/contact/Contact';
import Education from '@/components/education/Education';
import Hero from '@/components/hero/Hero';
import ProjectsSection from '@/components/projects/ProjectsSection';
import Techs from '@/components/techs/Techs';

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
