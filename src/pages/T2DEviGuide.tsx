import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';
import { t2dProject } from '../data/projects';
import { Container } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import { Reveal } from '../components/ui/MotionPrimitives';
import { T2DWorkflowDiagram } from '../components/diagrams/T2DWorkflowDiagram';
import { RagEvidenceDiagram } from '../components/diagrams/RagEvidenceDiagram';
import { T2DInterfacePreview } from '../components/diagrams/T2DInterfacePreview';

export function T2DEviGuide() {
  const { caseStudy } = t2dProject;

  return (
    <div className="bg-[#FAFAF7] py-10 sm:py-16">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0B253A] transition-colors hover:border-[#087F8C] hover:text-[#087F8C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <a
            href={t2dProject.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B253A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#123654]"
          >
            <span>GitHub Repository</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Overview */}
        <Reveal>
          <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-editorial sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087F8C]">
                {t2dProject.category}
              </span>
              <Badge variant="mint">{t2dProject.status}</Badge>
            </div>

            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0B253A] sm:text-4xl">
              {t2dProject.title}: {t2dProject.fullTitle}
            </h1>

            <div className="mt-6">
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#087F8C]">
                Overview
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#334155]">
                {caseStudy.overview}
              </p>
            </div>

            <div
              role="note"
              className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-[#0B253A] sm:text-sm"
            >
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <p>
                <strong>Disclaimer:</strong> {t2dProject.disclaimer}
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
        <Reveal className="mt-8">
          <h2 className="mb-4 font-heading text-xl font-bold text-[#0B253A]">Workflow</h2>
          <T2DWorkflowDiagram
            steps={t2dProject.workflowSteps}
            label={t2dProject.workflowLabel}
          />
        </Reveal>

        <Reveal className="mt-8">
          <RagEvidenceDiagram />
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
          <T2DInterfacePreview />
        </Reveal>

        {/* Limitations & GitHub */}
        <div className="mt-8 grid gap-6 md:grid-cols-12">
          <Reveal className="rounded-2xl border border-slate-200 bg-white p-6 md:col-span-8">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-[#087F8C]" aria-hidden="true" />
              <h2 className="font-heading text-lg font-bold text-[#0B253A]">
                Limitations
              </h2>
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

          <Reveal
            delay={0.06}
            className="flex flex-col justify-between rounded-2xl border border-[#C4DDD5] bg-[#F3F8F6] p-6 md:col-span-4"
          >
            <div>
              <h2 className="font-heading text-lg font-bold text-[#0B253A]">GitHub</h2>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                {t2dProject.githubNote}
              </p>
            </div>
            <a
              href={t2dProject.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#087F8C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#066670]"
            >
              <span>View Repository</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
