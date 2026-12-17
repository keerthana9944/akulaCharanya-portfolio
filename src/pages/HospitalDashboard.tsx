import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldAlert } from 'lucide-react';
import { hospitalProject } from '../data/projects';
import { Container } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import { Reveal } from '../components/ui/MotionPrimitives';
import { HospitalAnalyticsPreview } from '../components/charts/HospitalAnalyticsPreview';

export function HospitalDashboard() {
  const { caseStudy } = hospitalProject;

  return (
    <div className="bg-[#FAFAF7] py-10 sm:py-16">
      <Container>
        <div className="mb-8">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0B253A] transition-colors hover:border-[#087F8C] hover:text-[#087F8C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        {/* Overview */}
        <Reveal>
          <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-editorial sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087F8C]">
              {hospitalProject.category}
            </span>

            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0B253A] sm:text-4xl">
              {hospitalProject.fullTitle}
            </h1>

            <div className="mt-6">
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#087F8C]">
                Overview
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#334155]">
                {caseStudy.overview}
              </p>
            </div>
          </header>
        </Reveal>

        {/* Problem & Approach */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-heading text-lg font-bold text-[#0B253A]">Problem</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
              {caseStudy.problem}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-heading text-lg font-bold text-[#0B253A]">Approach</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
              {caseStudy.approach}
            </p>
          </Reveal>
        </div>

        {/* Workflow */}
        <Reveal className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-xl font-bold text-[#0B253A]">Workflow</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Capacity & Bed Tracking',
                desc: 'Bed availability, ward occupancy, and ICU utilization monitoring.',
              },
              {
                step: '02',
                title: 'Workforce Alignment',
                desc: 'Reviewing clinical staff availability alongside ward demand.',
              },
              {
                step: '03',
                title: 'Patient Flow Monitoring',
                desc: 'Observing emergency case inflow, discharges, and waiting time.',
              },
              {
                step: '04',
                title: 'Operational Review',
                desc: 'Using visual analytics to support resource monitoring.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-[#FAFAF7] p-4"
              >
                <span className="text-xs font-bold text-[#087F8C]">Stage {item.step}</span>
                <h3 className="mt-1 font-heading text-sm font-bold text-[#0B253A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Key Contributions & Technology */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <Reveal className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <h2 className="font-heading text-xl font-bold text-[#0B253A]">
              Key Contributions
            </h2>
            <ul className="mt-4 space-y-2.5">
              {caseStudy.contributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#087F8C]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={0.06}
            className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
          >
            <h2 className="font-heading text-xl font-bold text-[#0B253A]">Technology</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {caseStudy.technologies.map((tech) => (
                <Badge key={tech} variant="outline">
                  {tech}
                </Badge>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Project Preview */}
        <Reveal className="mt-8">
          <h2 className="mb-4 font-heading text-xl font-bold text-[#0B253A]">
            Project Preview
          </h2>
          <HospitalAnalyticsPreview />
        </Reveal>

        {/* Limitations */}
        <Reveal className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[#087F8C]" aria-hidden="true" />
            <h2 className="font-heading text-lg font-bold text-[#0B253A]">Limitations</h2>
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#334155]">
            {caseStudy.limitations.map((lim) => (
              <li key={lim} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B253A]"
                />
                <span>{lim}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </div>
  );
}
