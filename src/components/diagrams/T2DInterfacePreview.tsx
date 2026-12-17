import { useState } from 'react';
import {
  ClipboardList,
  Gauge,
  BookOpen,
  FileText,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { cn } from '../../utils/cn';

type TabKey = 'intake' | 'screening' | 'evidence' | 'summary' | 'report';

const TABS: { key: TabKey; label: string; icon: typeof ClipboardList }[] = [
  { key: 'intake', label: 'Patient Intake', icon: ClipboardList },
  { key: 'screening', label: 'Risk Screening', icon: Gauge },
  { key: 'evidence', label: 'Evidence Retrieval', icon: BookOpen },
  { key: 'summary', label: 'Clinical Summary', icon: ShieldCheck },
  { key: 'report', label: 'PDF Preview', icon: FileText },
];

export function T2DInterfacePreview() {
  const [activeTab, setActiveTab] = useState<TabKey>('intake');

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#0B253A] px-4 py-3 text-white sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#087F8C]" />
          </div>
          <span className="font-heading text-xs font-semibold tracking-wide text-slate-100">
            T2D-EviGuide · Streamlit Research Interface Concept
          </span>
        </div>
        <span className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-[#DFF3ED]">
          Illustrative Research Interface — Synthetic Demonstration Data
        </span>
      </div>

      {/* Streamlit-inspired sidebar + main workspace */}
      <div className="grid lg:grid-cols-12">
        {/* Left Navigation Panel */}
        <div className="border-b border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-4 lg:border-b-0 lg:border-r">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#64748B]">
            Application Modules
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 lg:flex-col">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]',
                    active
                      ? 'border-[#087F8C] bg-[#DFF3ED]/70 text-[#0B253A]'
                      : 'border-transparent bg-white text-[#475569] hover:border-slate-200 hover:text-[#0B253A]'
                  )}
                >
                  <Icon
                    className={cn(
                      'h-4 w-4 shrink-0',
                      active ? 'text-[#087F8C]' : 'text-[#64748B]'
                    )}
                    aria-hidden="true"
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-[#BFE7DC] bg-[#F2FBF8] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#066670]">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Safety Verification Indicator</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#334155]">
              Prototype guardrail status: Non-diagnostic screening frame active; prescribing
              guidance restricted; evidence traceability check enabled.
            </p>
          </div>
        </div>

        {/* Right Preview Canvas */}
        <div className="p-5 sm:p-6 lg:col-span-8">
          {activeTab === 'intake' && (
            <div>
              <div className="flex items-center justify-between">
                <h4 className="font-heading text-base font-bold text-[#0B253A]">
                  Structured Patient Information Form (Synthetic Preview)
                </h4>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-[#64748B]">
                  Validated Schema
                </span>
              </div>
              <p className="mt-1 text-xs text-[#64748B]">
                Illustrative placeholder fields representing structured demographic, anthropometric,
                and lifestyle inputs—not a live diagnostic calculator.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  { label: 'Age Group (Illustrative)', value: '45 – 54 years' },
                  { label: 'Body Mass Index (Calculated)', value: '27.4 kg/m² (Synthetic)' },
                  { label: 'Waist Circumference', value: 'Illustrative Structured Input' },
                  { label: 'Physical Activity & Diet', value: 'Daily intake & activity profile' },
                  { label: 'Blood Pressure / History', value: 'Structured history flags' },
                  { label: 'Laboratory Context (Optional)', value: 'HbA1c / Fasting Glucose slot' },
                ].map((field) => (
                  <div
                    key={field.label}
                    className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5"
                  >
                    <span className="block text-[11px] font-medium text-[#64748B]">
                      {field.label}
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold text-[#0B253A]">
                      {field.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'screening' && (
            <div>
              <h4 className="font-heading text-base font-bold text-[#0B253A]">
                FINDRISC Risk-Screening Overview (Illustrative)
              </h4>
              <p className="mt-1 text-xs text-[#64748B]">
                Demonstrates how Finnish Diabetes Risk Score parameters are organized alongside
                missing-data indicators before evidence retrieval.
              </p>
              <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Screening Framework
                    </span>
                    <p className="font-heading text-lg font-bold text-[#0B253A]">
                      FINDRISC Structured Factor Mapping
                    </p>
                  </div>
                  <span className="rounded-md bg-[#DFF3ED] px-2.5 py-1 text-xs font-semibold text-[#066670]">
                    Synthetic Demo Profile
                  </span>
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
                    <span className="text-[11px] text-[#64748B]">Data Completeness</span>
                    <p className="mt-0.5 text-sm font-bold text-[#0B253A]">
                      Validation Checked
                    </p>
                  </div>
                  <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
                    <span className="text-[11px] text-[#64748B]">Screening Role</span>
                    <p className="mt-0.5 text-sm font-bold text-[#087F8C]">
                      Risk Stratification
                    </p>
                  </div>
                  <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
                    <span className="text-[11px] text-[#64748B]">Clinical Boundary</span>
                    <p className="mt-0.5 text-sm font-bold text-[#0B253A]">
                      Non-Diagnostic
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'evidence' && (
            <div>
              <h4 className="font-heading text-base font-bold text-[#0B253A]">
                Evidence Retrieval Panel (Conceptual Preview)
              </h4>
              <p className="mt-1 text-xs text-[#64748B]">
                Illustrates how RAG retrieves relevant clinical guideline segments via ChromaDB
                without presenting fabricated citations.
              </p>
              <div className="mt-4 space-y-2.5">
                {[
                  {
                    source: 'Clinical Guideline Corpus (Indexed Chunk)',
                    tag: 'Semantic + Lexical Match',
                    summary:
                      'Guideline context retrieved to support screening interpretation and preventive lifestyle framing.',
                  },
                  {
                    source: 'Medical Literature Repository (Metadata Preserved)',
                    tag: 'Traceable Context',
                    summary:
                      'Relevant excerpt metadata passed to the assessment module to maintain reference traceability.',
                  },
                ].map((item) => (
                  <div
                    key={item.source}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0B253A]">{item.source}</span>
                      <span className="rounded bg-[#DFF3ED] px-2 py-0.5 text-[10px] font-semibold text-[#066670]">
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#475569]">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'summary' && (
            <div>
              <h4 className="font-heading text-base font-bold text-[#0B253A]">
                LLM-Assisted Clinical Summary &amp; Safety Panel
              </h4>
              <p className="mt-1 text-xs text-[#64748B]">
                Shows how generated summaries are structured around patient context, retrieved
                evidence, missing data transparency, and safety verification.
              </p>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                  <p className="text-xs font-semibold text-[#0B253A]">
                    Structured Assessment Blocks
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#475569]">
                    <li>• Summary of provided patient context &amp; FINDRISC factors</li>
                    <li>• Evidence-supported lifestyle and preventive screening considerations</li>
                    <li>• Explicit note on missing clinical values or uncertainty</li>
                  </ul>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-[#BFE7DC] bg-[#F2FBF8] p-3.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#087F8C]" aria-hidden="true" />
                  <p className="text-xs text-[#0B253A]">
                    <strong>Safety Verification Pass:</strong> Automated guardrails verify that the
                    output distinguishes risk screening from diagnosis and avoids unsupported
                    prescribing statements.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'report' && (
            <div>
              <h4 className="font-heading text-base font-bold text-[#0B253A]">
                Structured PDF Report Generation Preview
              </h4>
              <p className="mt-1 text-xs text-[#64748B]">
                Demonstrates the layout sections compiled into a downloadable research summary PDF.
              </p>
              <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="border-b border-slate-200 pb-3">
                  <p className="font-heading text-sm font-bold text-[#0B253A]">
                    T2D-EviGuide — Clinical Decision Support Prototype Report
                  </p>
                  <p className="text-[11px] text-[#64748B]">
                    Synthetic Document Outline · Academic Research Prototype
                  </p>
                </div>
                <div className="mt-3 grid gap-2 text-xs text-[#334155] sm:grid-cols-2">
                  <div className="rounded bg-white p-2.5 ring-1 ring-slate-200">
                    1. Patient Context Summary
                  </div>
                  <div className="rounded bg-white p-2.5 ring-1 ring-slate-200">
                    2. FINDRISC Screening Overview
                  </div>
                  <div className="rounded bg-white p-2.5 ring-1 ring-slate-200">
                    3. Evidence-Grounded Notes
                  </div>
                  <div className="rounded bg-white p-2.5 ring-1 ring-slate-200">
                    4. Safety Checks &amp; Disclaimer
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-5 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-[11px] text-[#475569]">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#087F8C]" aria-hidden="true" />
            <span>
              Conceptual interface illustration only. No real patient records or live clinical
              diagnoses are processed in this portfolio.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
