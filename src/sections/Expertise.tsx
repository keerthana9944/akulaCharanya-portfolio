import {
  HeartHandshake,
  Cpu,
  BarChart3,
  Code2,
  Wrench,
  Apple,
} from 'lucide-react';
import { skillGroups } from '../data/skills';
import { Container } from '../components/ui/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/MotionPrimitives';

const iconMap = {
  'heart-handshake': HeartHandshake,
  cpu: Cpu,
  'bar-chart': BarChart3,
  code: Code2,
  wrench: Wrench,
  apple: Apple,
};

export function Expertise() {
  return (
    <section
      id="expertise"
      className="scroll-mt-14 border-b border-slate-200/80 bg-white py-9 md:flex md:min-h-[calc(100svh-3.5rem)] md:flex-col md:justify-center"
    >
      <Container>
        <SectionHeader title="Expertise" />

        <Reveal className="mt-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => {
              const Icon = iconMap[group.iconName];
              return (
                <div
                  key={group.id}
                  className="rounded-xl border border-slate-200/90 bg-[#FAFAF7] p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DDECE7]/70 text-[#087F8C]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-sm font-bold text-[#0B253A]">
                      {group.title}
                    </h3>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-slate-200/80 bg-white px-2.5 py-1 text-xs font-medium text-[#334155]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
