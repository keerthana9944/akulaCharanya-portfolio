import { experienceEntries } from '../data/experience';
import { Container } from '../components/ui/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/MotionPrimitives';

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-14 border-b border-slate-200/80 bg-[#FAFAF7] py-9 md:flex md:min-h-[calc(100svh-3.5rem)] md:flex-col md:justify-center"
    >
      <Container>
        <SectionHeader title="Clinical Experience" />

        <Reveal className="mt-5">
          <div className="space-y-3 border-l border-slate-200 pl-5 sm:pl-6">
            {experienceEntries.map((item) => (
              <article
                key={item.id}
                className="relative rounded-xl border border-slate-200/90 bg-white p-4"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-5 h-2.5 w-2.5 rounded-full bg-[#087F8C] ring-4 ring-[#FAFAF7] sm:-left-[29px]"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#0B253A] sm:text-base">
                      {item.role}
                    </h3>
                    <p className="text-xs font-medium text-[#087F8C] sm:text-sm">
                      {item.organization}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#64748B]">
                    {item.period}
                  </span>
                </div>

                <ul className="mt-2 space-y-1 text-xs text-[#475569] sm:text-sm">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#087F8C]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
