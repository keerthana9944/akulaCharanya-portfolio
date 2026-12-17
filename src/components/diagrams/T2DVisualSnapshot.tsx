import { BookOpen, Gauge, ShieldCheck } from 'lucide-react';

export function T2DVisualSnapshot() {
  return (
    <div className="relative flex h-32 w-full flex-col justify-end overflow-hidden bg-gradient-to-br from-[#0B253A] via-[#10334F] to-[#087F8C]/85 p-3.5 text-white sm:h-36 sm:p-4">
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-white/15 bg-white/10 p-2 backdrop-blur-sm">
          <Gauge className="h-3.5 w-3.5 text-[#DDECE7]" aria-hidden="true" />
          <p className="mt-1 text-[11px] font-semibold text-white">FINDRISC</p>
          <p className="text-[10px] text-slate-300">Risk Screening</p>
        </div>
        <div className="rounded-lg border border-white/15 bg-white/10 p-2 backdrop-blur-sm">
          <BookOpen className="h-3.5 w-3.5 text-[#DDECE7]" aria-hidden="true" />
          <p className="mt-1 text-[11px] font-semibold text-white">RAG Engine</p>
          <p className="text-[10px] text-slate-300">Literature Retrieval</p>
        </div>
        <div className="rounded-lg border border-white/15 bg-white/10 p-2 backdrop-blur-sm">
          <ShieldCheck className="h-3.5 w-3.5 text-[#DDECE7]" aria-hidden="true" />
          <p className="mt-1 text-[11px] font-semibold text-white">Guardrails</p>
          <p className="text-[10px] text-slate-300">Safety &amp; PDF</p>
        </div>
      </div>
    </div>
  );
}
