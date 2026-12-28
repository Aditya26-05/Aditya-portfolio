import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import SkillsSection from '@/components/sections/SkillsSection';
import AboutSection from '@/components/sections/AboutSection';
import EducationSection from '@/components/sections/EducationSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/footer/Footer';

export default function Home() {
  return (
    <div className="flex flex-col space-y-6">
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
