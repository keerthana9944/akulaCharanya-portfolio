import { Link } from 'react-router-dom';
import { ExternalLink, Github, AlertCircle, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import {
  hospitalProject,
  selectedWorkHeader,
  t2dProject,
} from '../data/projects';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/MotionPrimitives';
import { T2DVisualSnapshot } from '../components/diagrams/T2DVisualSnapshot';
import { HospitalVisualSnapshot } from '../components/charts/HospitalVisualSnapshot';

export function SelectedWork() {
  return (
    <section
      id="projects"
      className="scroll-mt-14 border-b border-slate-200/80 bg-[#FAFAF7] py-7 md:flex md:min-h-[calc(100svh-3.5rem)] md:flex-col md:justify-center"
    >
      <Container>
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#0B253A] sm:text-3xl">
            {selectedWorkHeader.heading}
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-2 h-1 w-10 rounded-full bg-[#087F8C]"
          />
          <p className="mt-2.5 text-sm text-[#64748B]">
            {selectedWorkHeader.supportingText}
          </p>
        </div>

        {/* 2-Column Project Cards */}
        <Reveal className="mt-6">
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            {/* Project 1 — T2D-EviGuide */}
            <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#087F8C]/50 bg-white shadow-editorial transition-all duration-300 hover:-translate-y-0.5 hover:border-[#087F8C]">
              <div className="relative">
                <span className="absolute left-3.5 top-3 z-10 rounded-full border border-white/25 bg-[#0B253A]/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#DDECE7] backdrop-blur-sm">
                  PROJECT 1
                </span>
                <span className="absolute right-3.5 top-3 z-10 rounded-full border border-white/20 bg-white/15 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                  {t2dProject.status}
                </span>
                <T2DVisualSnapshot />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#087F8C] sm:text-xl">
                    {t2dProject.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {t2dProject.shortDescription}
                  </p>

                  <div className="mt-3">
                    <span className="inline-block rounded-full border border-slate-200 bg-[#FAFAF7] px-3 py-1 text-[11px] font-medium text-[#475569]">
                      {t2dProject.homepageTags.join(', ')}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={t2dProject.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-[#FAFAF7] px-3 py-2 text-xs font-semibold text-[#0B253A] transition-colors hover:border-[#087F8C] hover:text-[#087F8C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] sm:text-sm"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>

                    <Link
                      to={t2dProject.route}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#087F8C] bg-white px-3 py-2 text-xs font-semibold text-[#087F8C] transition-colors hover:bg-[#087F8C] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] sm:text-sm"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Case Study</span>
                    </Link>
                  </div>

                  <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-[#64748B]">
                    <AlertCircle className="h-3 w-3 shrink-0 text-[#087F8C]" aria-hidden="true" />
                    <span>{t2dProject.disclaimer}</span>
                  </p>
                </div>
              </div>
            </article>

            {/* Project 2 — Hospital Resource Management */}
            <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-editorial transition-all duration-300 hover:-translate-y-0.5 hover:border-[#087F8C]/70">
              <div className="relative">
                <span className="absolute left-3.5 top-3 z-10 rounded-full border border-[#C4DDD5] bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0B253A] backdrop-blur-sm">
                  PROJECT 2
                </span>
                <HospitalVisualSnapshot />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#0B253A] sm:text-xl">
                    {hospitalProject.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {hospitalProject.shortDescription}
                  </p>

                  <div className="mt-3">
                    <span className="inline-block rounded-full border border-slate-200 bg-[#FAFAF7] px-3 py-1 text-[11px] font-medium text-[#475569]">
                      {hospitalProject.homepageTags.join(', ')}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <Link
                    to={hospitalProject.route}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#087F8C] bg-white px-3 py-2 text-xs font-semibold text-[#087F8C] transition-colors hover:bg-[#087F8C] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] sm:text-sm"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <p className="mt-2.5 text-[11px] text-[#64748B]">
                    Healthcare analytics academic project · Hospital operations
                  </p>
                </div>
              </div>
            </article>
          </div>
        </Reveal>

        {/* Bottom Centered GitHub CTA */}
        <div className="mt-6 flex justify-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B253A] shadow-subtle transition-colors hover:border-[#087F8C] hover:text-[#087F8C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] sm:text-sm"
          >
            <Github className="h-4 w-4 text-[#087F8C]" aria-hidden="true" />
            <span>View More on GitHub</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
