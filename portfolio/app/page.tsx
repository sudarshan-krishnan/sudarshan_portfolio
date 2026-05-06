import { Hero } from '@/components/hero/hero';
import { ExperienceSection } from '@/components/work/experience-section';
import { SelectedWork } from '@/components/work/selected-work';
import { EducationSection } from '@/components/work/education-section';
import { ChatSection } from '@/components/chat/chat-section';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExperienceSection />
      <SelectedWork />
      <EducationSection />
      <ChatSection />
    </>
  );
}
