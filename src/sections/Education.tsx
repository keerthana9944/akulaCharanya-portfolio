import { GraduationCap, Award } from 'lucide-react';
import { conferenceEntries, educationEntries } from '../data/education';
import { Container } from '../components/ui/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/MotionPrimitives';

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-14 border-b border-slate-200/80 bg-white py-10 md:flex md:min-h-[calc(100svh-3.5rem)] md:flex-col md:justify-center"
    >
      <Container>
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Compact Academic Timeline */}
            <div className="lg:col-span-7">
              <SectionHeader title="Education" />

              <div className="mt-5 space-y-5 border-l border-slate-200 pl-5">
                {educationEntries.map((edu) => (
                  <div key={edu.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#DDECE7] text-[#087F8C]"
                    >
                      <GraduationCap className="h-2.5 w-2.5" />
                    </span>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-heading text-base font-bold text-[#0B253A]">
                        {edu.degree}
                      </h3>
                      <span className="text-xs font-medium text-[#64748B]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-[#475569]">{edu.institution}</p>
                    <p className="mt-1 text-xs font-semibold text-[#087F8C]">{edu.result}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Compact Certifications & Conferences Subsection */}
            <div className="lg:col-span-5">
              <SectionHeader title="Certifications & Conferences" />

              <ul className="mt-5 space-y-3">
                {conferenceEntries.map((conf) => (
                  <li
                    key={conf.id}
                    className="flex items-start gap-3 rounded-xl border border-slate-200/90 bg-[#FAFAF7] px-4 py-3.5"
                  >
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#087F8C]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium leading-snug text-[#0B253A]">
                      {conf.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
