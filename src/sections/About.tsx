import { Activity, BarChart3, Brain, HeartPulse } from 'lucide-react';
import { aboutContent, languagesList, strengthsList } from '../data/profile';
import { Container } from '../components/ui/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/MotionPrimitives';

const pillarIcons = {
  'heart-pulse': HeartPulse,
  'bar-chart': BarChart3,
  brain: Brain,
  activity: Activity,
};

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-14 border-b border-slate-200/80 bg-[#FAFAF7] py-10 md:flex md:min-h-[calc(100svh-3.5rem)] md:flex-col md:justify-center"
    >
      <Container>
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Intro + 4 Compact Focus Items */}
            <div className="lg:col-span-7">
              <SectionHeader title={aboutContent.heading} />
              <p className="mt-4 text-base leading-relaxed text-[#334155]">
                {aboutContent.paragraph}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {aboutContent.pillars.map((pillar) => {
                  const Icon = pillarIcons[pillar.iconName];
                  return (
                    <div
                      key={pillar.id}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-3"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0 text-[#087F8C]"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold leading-tight text-[#0B253A]">
                        {pillar.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Compact Strengths & Languages */}
            <div className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 lg:col-span-5">
              <div>
                <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#087F8C]">
                  Strengths
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                  {strengthsList.join(' · ')}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#087F8C]">
                  Languages
                </h3>
                <p className="mt-2.5 text-sm text-[#334155]">
                  {languagesList.map((lang) => lang.name).join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
