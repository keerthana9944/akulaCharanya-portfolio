import { Mail, Linkedin, Github } from 'lucide-react';
import { profile } from '../../data/profile';
import { Container } from '../ui/Container';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-[#FAFAF7] py-6">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-heading text-sm font-bold text-[#0B253A]">
              {profile.name}
            </p>
            <p className="mt-0.5 text-xs text-[#64748B]">{profile.designation}</p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Akula Charanya"
              className="text-[#64748B] transition-colors hover:text-[#087F8C]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn Profile"
              className="text-[#64748B] transition-colors hover:text-[#087F8C]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub Profile"
              className="text-[#64748B] transition-colors hover:text-[#087F8C]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="text-xs text-[#64748B]">© {year}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
