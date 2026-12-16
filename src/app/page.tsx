import { profileData } from '@/data/profile';
import { skillGroups } from '@/data/skills';
import { projectsData } from '@/data/projects';
import { experienceData } from '@/data/experience';
import { HeroSection } from '@/components/HeroSection';
import { FeaturedProjectsPreview } from '@/components/projects/FeaturedProjectsPreview';
import { AboutSkillsSection } from '@/components/AboutSkillsSection';
import { ExperienceSection } from '@/components/ExperienceSection';

export default function HomePage() {
  return (
    <>
      <HeroSection profile={profileData} />
      <FeaturedProjectsPreview projects={projectsData} />
      <AboutSkillsSection
        about={profileData.about}
        skillGroups={skillGroups}
        avatarUrl={profileData.avatarUrl}
        fullName={profileData.fullName}
      />
      <ExperienceSection items={experienceData} />
    </>
  );
}
