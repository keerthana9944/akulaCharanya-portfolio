import { GraduationCap } from 'lucide-react';
import { profile } from '../../data/profile';

export function HeroPortraitPlaceholder() {
  return (
    <div className="relative mx-auto w-full max-w-[330px] sm:max-w-[350px] lg:ml-auto lg:mr-0">
      <div className="relative aspect-[4/4.1] overflow-hidden rounded-2xl border border-[#C4DDD5] bg-gradient-to-br from-[#DDECE7] via-[#EEF6F3] to-white p-6 shadow-editorial">
        <svg
          viewBox="0 0 320 340"
          className="h-full w-full"
          role="img"
          aria-label="Abstract initials portrait placeholder for Akula Charanya"
        >
          <defs>
            <linearGradient id="portraitRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#087F8C" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0B253A" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          <circle
            cx="160"
            cy="155"
            r="116"
            fill="none"
            stroke="url(#portraitRing)"
            strokeWidth="1.25"
          />
          <circle
            cx="160"
            cy="155"
            r="84"
            fill="#FFFFFF"
            fillOpacity="0.72"
            stroke="#C4DDD5"
            strokeWidth="1"
          />

          <circle cx="242" cy="73" r="5" fill="#087F8C" />
          <circle cx="78" cy="236" r="4" fill="#0B253A" fillOpacity="0.45" />

          <text
            x="160"
            y="170"
            textAnchor="middle"
            fill="#0B253A"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            fontSize="44"
            fontWeight="700"
            letterSpacing="-1.5"
          >
            {profile.initials}
          </text>
          <text
            x="160"
            y="196"
            textAnchor="middle"
            fill="#087F8C"
            fontFamily="Newsreader, Georgia, serif"
            fontStyle="italic"
            fontSize="13.5"
          >
            Informatics &amp; AI
          </text>
        </svg>

        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-xl border border-[#C4DDD5]/80 bg-white/95 px-3.5 py-2.5 backdrop-blur-sm">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DDECE7] text-[#087F8C]">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold text-[#0B253A]">
            {profile.heroAchievement}
          </span>
        </div>
      </div>
    </div>
  );
}
