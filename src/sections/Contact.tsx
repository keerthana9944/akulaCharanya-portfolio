import { Mail, Linkedin, Github, MapPin, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/MotionPrimitives';

export function Contact() {
  return (
    <section
      id="contact"
      className="flex flex-1 scroll-mt-14 items-center bg-[#0B253A] py-10 text-white sm:py-12"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {profile.contactHeading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {profile.contactDescription}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#0C9AA9]" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#0C9AA9]" aria-hidden="true" />
                  <span>{profile.location}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#087F8C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#066670] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDECE7]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#DDECE7] hover:bg-white/10"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#DDECE7] hover:bg-white/10"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
