import About from '@/components/about/About';
import Certifications from '@/components/certifications/Certifications';
import Contact from '@/components/contact/Contact';
import Education from '@/components/education/Education';
import Hero from '@/components/hero/Hero';
import ProjectsSection from '@/components/projects/ProjectsSection';
import Techs from '@/components/techs/Techs';
import ChapterThread from '@/components/ui/ChapterThread';

export default function Home() {
  return (
    <>
      <ChapterThread />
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
