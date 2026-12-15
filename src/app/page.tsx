import { profileData } from '@/data/profile';
import { skillGroups } from '@/data/skills';
import { projectsData } from '@/data/projects';
import { experienceData } from '@/data/experience';
import { servicesData } from '@/data/services';
import { HeroSection } from '@/components/HeroSection';
import { ServicesPreviewSection } from '@/components/services/ServicesPreviewSection';
import { FeaturedProjectsPreview } from '@/components/projects/FeaturedProjectsPreview';
import { AboutSkillsSection } from '@/components/AboutSkillsSection';
import { ExperienceSection } from '@/components/ExperienceSection';

export default function HomePage() {
  return (
    <>
      <HeroSection profile={profileData} />
      <ServicesPreviewSection services={servicesData} />
      <FeaturedProjectsPreview projects={projectsData} />
      <AboutSkillsSection about={profileData.about} skillGroups={skillGroups} />
      <ExperienceSection items={experienceData} />
    </>
  );
}
