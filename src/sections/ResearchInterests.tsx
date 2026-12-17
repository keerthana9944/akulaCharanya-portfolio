import { Compass } from 'lucide-react';
import { researchInterestTags } from '../data/profile';
import { Container } from '../components/ui/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/MotionPrimitives';

export function ResearchInterests() {
  return (
    <section className="border-b border-slate-200/80 bg-white py-7 sm:py-9">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <SectionHeader title="Research Interests" />

            <div className="flex flex-wrap gap-2">
              {researchInterestTags.map((interest) => (
                <span
                  key={interest}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C4DDD5] bg-[#F3F8F6] px-3.5 py-1.5 text-xs font-semibold text-[#0B253A]"
                >
                  <Compass className="h-3.5 w-3.5 text-[#087F8C]" aria-hidden="true" />
                  <span>{interest}</span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
