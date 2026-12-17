import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FileText, Menu, X, ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { cn } from '../../utils/cn';
import { Container } from '../ui/Container';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(
    NAV_LINKS.map((l) => l.id),
    isHome
  );
  const { isScrolled, showBackToTop } = useScrollProgress();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 transition-all duration-200',
          isScrolled
            ? 'border-b border-slate-200/80 bg-[#FAFAF7]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-[#FAFAF7]/85 backdrop-blur-sm'
        )}
      >
        <Container>
          <div className="flex h-14 items-center justify-between gap-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="group flex items-center gap-2 rounded-md py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]"
              aria-label="Akula Charanya — Home"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0B253A] font-heading text-xs font-bold text-white transition-colors group-hover:bg-[#087F8C]">
                {profile.initials}
              </span>
              <span className="font-heading text-base font-bold tracking-tight text-[#0B253A]">
                {profile.wordmark}
              </span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 md:flex"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  (isHome && activeSection === link.id) ||
                  (!isHome &&
                    link.id === 'projects' &&
                    location.pathname.startsWith('/projects'));

                return (
                  <a
                    key={link.id}
                    href={`/#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]',
                      isActive
                        ? 'text-[#087F8C]'
                        : 'text-[#475569] hover:text-[#0B253A]'
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={profile.cvUrl}
                download={profile.cvFileName}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#0B253A]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B253A] transition-colors hover:border-[#087F8C] hover:text-[#087F8C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]"
              >
                <FileText className="h-3.5 w-3.5 text-[#087F8C]" aria-hidden="true" />
                <span>Resume</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0B253A] transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] md:hidden"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </Container>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden border-t border-slate-200 bg-white md:hidden"
            >
              <Container className="py-2.5">
                <nav aria-label="Mobile navigation" className="flex flex-col gap-0.5">
                  {NAV_LINKS.map((link) => {
                    const isActive = isHome && activeSection === link.id;
                    return (
                      <a
                        key={link.id}
                        href={`/#${link.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.id);
                        }}
                        className={cn(
                          'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-[#DDECE7]/70 text-[#0B253A]'
                            : 'text-[#475569] hover:bg-slate-50'
                        )}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </nav>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-5 right-5 z-40 inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0B253A] shadow-subtle transition-colors hover:border-[#087F8C] hover:text-[#087F8C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
