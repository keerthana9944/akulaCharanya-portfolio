import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Mail, Linkedin, Github } from 'lucide-react';
import { profile } from '../data/profile';
import { Container } from '../components/ui/Container';
import { HeroPortraitPlaceholder } from '../components/diagrams/HeroPortraitPlaceholder';

export function Hero() {
  const prefersReduced = useReducedMotion();

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="scroll-mt-14 bg-[#FAFAF7] pt-7 pb-8 sm:pt-10 sm:pb-10"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#087F8C]">
              {profile.heroLabel}
            </p>

            <h1
              className="mt-2.5 font-heading font-extrabold tracking-tight text-[#0B253A]"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.45rem)', lineHeight: 1.08 }}
            >
              {profile.heroHeading}
            </h1>

            <p className="mt-2.5 font-serif text-xl italic text-[#087F8C] sm:text-2xl">
              {profile.heroTagline}
            </p>

            <p className="mt-3.5 max-w-xl text-base leading-relaxed text-[#475569]">
              {profile.heroDescription}
            </p>

            {/* Primary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B253A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#123654] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={profile.cvUrl}
                download={profile.cvFileName}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B253A] transition-colors hover:border-[#087F8C] hover:text-[#087F8C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4 text-[#087F8C]" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <div className="ml-1 flex items-center gap-1.5">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#DDECE7]/60 hover:text-[#0B253A]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#DDECE7]/60 hover:text-[#0B253A]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send Email"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#DDECE7]/60 hover:text-[#0B253A]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Portrait Placeholder */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.5,
              delay: prefersReduced ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <HeroPortraitPlaceholder />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
