import { BookOpen, Database, FileCheck, Layers, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

export function RagEvidenceDiagram() {
  const stages = [
    {
      title: 'Medical Literature & Clinical Guidelines',
      detail: 'Processed guideline texts and literature excerpts segmented into traceable chunks.',
      icon: BookOpen,
      tone: 'bg-white border-slate-200',
    },
    {
      title: 'Evidence Retrieval (RAG)',
      detail: 'Semantic vector search (ChromaDB) combined with lexical matching for query relevance.',
      icon: Database,
      tone: 'bg-[#F8FAFC] border-slate-200',
    },
    {
      title: 'Retrieved Context',
      detail: 'Structured context excerpts with source metadata preserved for transparent grounding.',
      icon: Layers,
      tone: 'bg-[#F2FBF8] border-[#BFE7DC]',
    },
    {
      title: 'Large Language Model',
      detail: 'Synthesizes patient context and retrieved evidence without ungrounded clinical claims.',
      icon: Sparkles,
      tone: 'bg-[#F8FAFC] border-slate-200',
    },
    {
      title: 'Evidence-Supported Clinical Summary',
      detail: 'Generates a structured summary followed by automated safety & citation checks.',
      icon: FileCheck,
      tone: 'bg-[#0B253A] text-white border-[#0B253A]',
      dark: true,
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087F8C]">
            Evidence-Grounded AI Architecture
          </p>
          <h3 className="mt-1 font-heading text-lg font-bold text-[#0B253A]">
            How Retrieval-Augmented Generation Supports Clinical Grounding
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#DFF3ED] px-2.5 py-1 text-[11px] font-semibold text-[#0B253A]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#087F8C]" aria-hidden="true" />
          Traceable Context Flow
        </span>
      </div>

      <div className="mt-6 grid gap-3 lg:grid-cols-5">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          return (
            <div key={stage.title} className="relative flex items-stretch">
              <div
                className={`flex w-full flex-col justify-between rounded-xl border p-4 ${stage.tone}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                        stage.dark
                          ? 'bg-[#087F8C] text-white'
                          : 'bg-[#DFF3ED] text-[#087F8C]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        stage.dark ? 'text-[#DFF3ED]' : 'text-[#64748B]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <h4
                    className={`mt-3 font-heading text-sm font-bold leading-snug ${
                      stage.dark ? 'text-white' : 'text-[#0B253A]'
                    }`}
                  >
                    {stage.title}
                  </h4>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      stage.dark ? 'text-slate-300' : 'text-[#475569]'
                    }`}
                  >
                    {stage.detail}
                  </p>
                </div>
              </div>
              {idx < stages.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center px-1 text-[#087F8C] lg:flex"
                >
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
