import { highlights } from '../data/profile';
import { Container } from '../components/ui/Container';

export function Highlights() {
  return (
    <section
      aria-label="Academic Highlights"
      className="flex flex-1 items-center border-y border-slate-200/80 bg-white py-5"
    >
      <Container>
        <div className="grid gap-5 divide-y divide-slate-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {highlights.map((item, idx) => (
            <div
              key={item.id}
              className={`flex items-baseline gap-3 pt-4 first:pt-0 sm:pt-0 ${
                idx > 0 ? 'sm:pl-6' : ''
              }`}
            >
              <span className="font-heading text-xl font-extrabold text-[#0B253A] sm:text-2xl">
                {item.value}
              </span>
              <span className="text-xs font-medium text-[#64748B] sm:text-sm">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
