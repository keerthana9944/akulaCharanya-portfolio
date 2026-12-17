import { useState } from 'react';
import {
  ClipboardList,
  ShieldCheck,
  Gauge,
  BookOpen,
  Sparkles,
  CheckCircle2,
  FileText,
  ArrowRight,
  ArrowDown,
} from 'lucide-react';
import { motion } from 'framer-motion';
import type { WorkflowStep } from '../../data/projects';
import { cn } from '../../utils/cn';

const stepIcons = {
  clipboard: ClipboardList,
  'shield-check': ShieldCheck,
  gauge: Gauge,
  'book-open': BookOpen,
  sparkles: Sparkles,
  'check-circle': CheckCircle2,
  'file-text': FileText,
};

interface T2DWorkflowDiagramProps {
  steps: WorkflowStep[];
  label: string;
}

export function T2DWorkflowDiagram({ steps, label }: T2DWorkflowDiagramProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];
  const ActiveIcon = stepIcons[activeStep.iconName];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087F8C]">
            System Workflow Diagram
          </p>
          <h3 className="mt-1 font-heading text-lg font-bold text-[#0B253A]">
            End-to-End Evidence-Grounded Decision-Support Pipeline
          </h3>
        </div>
        <span className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#475569]">
          {label}
        </span>
      </div>

      {/* Desktop / Tablet connected horizontal-wrapped flow */}
      <div className="mt-6 hidden md:block">
        <div className="grid grid-cols-7 gap-2">
          {steps.map((step, index) => {
            const Icon = stepIcons[step.iconName];
            const isSelected = index === activeIndex;
            return (
              <div key={step.id} className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    'group flex h-full w-full flex-col items-start rounded-xl border p-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]',
                    isSelected
                      ? 'border-[#087F8C] bg-[#F2FBF8] shadow-subtle'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-[#087F8C]/40 hover:bg-white'
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={cn(
                        'flex h-7 w-7 items-center justify-center rounded-lg transition-colors',
                        isSelected
                          ? 'bg-[#087F8C] text-white'
                          : 'bg-[#DFF3ED] text-[#087F8C] group-hover:bg-[#087F8C]/15'
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-bold text-[#64748B]">
                      {step.stepNumber}
                    </span>
                  </div>
                  <span className="mt-2.5 font-heading text-xs font-bold leading-snug text-[#0B253A]">
                    {step.shortTitle}
                  </span>
                </button>
                {index < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none -mr-2.5 ml-0.5 z-10 flex shrink-0 items-center text-[#087F8C]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile vertical flow */}
      <div className="mt-5 flex flex-col gap-2 md:hidden">
        {steps.map((step, index) => {
          const Icon = stepIcons[step.iconName];
          const isSelected = index === activeIndex;
          return (
            <div key={step.id} className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]',
                  isSelected
                    ? 'border-[#087F8C] bg-[#F2FBF8]'
                    : 'border-slate-200 bg-[#F8FAFC]'
                )}
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                    isSelected
                      ? 'bg-[#087F8C] text-white'
                      : 'bg-[#DFF3ED] text-[#087F8C]'
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-semibold text-[#64748B]">
                    Step {step.stepNumber}
                  </span>
                  <p className="font-heading text-sm font-bold text-[#0B253A]">
                    {step.title}
                  </p>
                </div>
              </button>
              {index < steps.length - 1 && (
                <ArrowDown
                  className="my-1 h-4 w-4 text-[#087F8C]/70"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive step details panel */}
      <motion.div
        key={activeStep.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mt-5 rounded-xl border border-[#BFE7DC] bg-[#F2FBF8]/70 p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#087F8C] text-white">
              <ActiveIcon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#066670]">
                Stage {activeStep.stepNumber} of 0{steps.length}
              </span>
              <h4 className="font-heading text-base font-bold text-[#0B253A]">
                {activeStep.title}
              </h4>
            </div>
          </div>
          <code className="rounded-md border border-[#BFE7DC] bg-white px-2.5 py-1 text-xs font-medium text-[#0B253A]">
            {activeStep.moduleRef}
          </code>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#334155]">
          {activeStep.description}
        </p>
      </motion.div>
    </div>
  );
}
