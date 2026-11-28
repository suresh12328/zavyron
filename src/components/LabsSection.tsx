import React, { useMemo, useState } from 'react';
import { BookOpen, Cpu, ShieldCheck } from 'lucide-react';
import { AI_LAB_EXPERIMENTS, CYBER_LAB_MODULES } from '../data/labs';
import { assessPassphraseEducation, simulateAiPipeline } from '../utils/portfolio';

export function LabsSection() {
  const [selectedAiIdx, setSelectedAiIdx] = useState(0);
  const [promptSample, setPromptSample] = useState(
    'Design a cloud architecture review checklist with defensive security headers.'
  );

  const [selectedCyberIdx, setSelectedCyberIdx] = useState(0);
  const [passphraseInput, setPassphraseInput] = useState('Zavyron-Learn#2026');

  const activeExperiment = AI_LAB_EXPERIMENTS[selectedAiIdx];
  const activeCyber = CYBER_LAB_MODULES[selectedCyberIdx];

  const pipelineResult = useMemo(
    () => simulateAiPipeline(promptSample),
    [promptSample]
  );

  const passphraseResult = useMemo(
    () => assessPassphraseEducation(passphraseInput),
    [passphraseInput]
  );

  return (
    <section
      id="labs-section"
      className="py-16 sm:py-20 border-b border-slate-200/80 dark:border-[#AAB6CC]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-mono-tech text-xs tracking-[0.16em] text-[#0866FF] dark:text-[#00D9FF] mb-2">
            INTERACTIVE EXPERIMENTATION &amp; LEARNING
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            AI Lab &amp; Cyber Lab
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-[#AAB6CC]">
            Safe, educational demonstrations exploring structured AI automation concepts and
            defensive cybersecurity practices.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* AI LAB */}
          <div className="rounded-2xl zav-glass p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#8B45FF]/12 border border-[#8B45FF]/30 flex items-center justify-center text-[#7132E6] dark:text-[#A875FF]">
                    <Cpu className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      AI Lab
                    </h3>
                    <p className="font-mono-tech text-xs text-slate-500 dark:text-[#AAB6CC]">
                      Tools · Automation · ML Concepts
                    </p>
                  </div>
                </div>
              </div>

              {/* Experiment Switcher */}
              <div
                role="tablist"
                aria-label="AI Lab experiments"
                className="flex flex-wrap gap-2 p-1 rounded-xl bg-slate-100 dark:bg-[#050B18] border border-slate-200 dark:border-[#AAB6CC]/15 mb-5"
              >
                {AI_LAB_EXPERIMENTS.map((exp, idx) => (
                  <button
                    key={exp.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedAiIdx === idx}
                    onClick={() => setSelectedAiIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selectedAiIdx === idx
                        ? 'bg-white dark:bg-[#0F1A33] text-[#0866FF] dark:text-[#00D9FF] shadow-sm'
                        : 'text-slate-600 dark:text-[#AAB6CC] hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {exp.category}
                  </button>
                ))}
              </div>

              <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-1.5">
                {activeExperiment.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-[#AAB6CC] mb-4 leading-relaxed">
                {activeExperiment.summary}
              </p>

              {/* Pipeline Stages */}
              <div className="space-y-3 mb-5">
                {activeExperiment.stages.map((stage) => (
                  <div
                    key={stage.label}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050B18]/85 border border-slate-200 dark:border-[#AAB6CC]/12"
                  >
                    <p className="font-display text-xs font-semibold text-slate-900 dark:text-white">
                      {stage.label}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-[#AAB6CC] mt-1">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Interactive Guardrail Sandbox */}
              <div className="pt-4 border-t border-slate-200 dark:border-[#AAB6CC]/12">
                <label
                  htmlFor="ai-lab-input"
                  className="block font-display text-xs font-semibold text-slate-900 dark:text-white mb-2"
                >
                  Interactive Input Sanitization &amp; Intent Classifier Demo
                </label>
                <input
                  id="ai-lab-input"
                  type="text"
                  value={promptSample}
                  onChange={(e) => setPromptSample(e.target.value)}
                  placeholder="Type a sample technical request..."
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-[#050B18] border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0866FF]"
                />
                <div className="mt-3 p-3 rounded-lg bg-slate-900 text-[#DCE6F7] font-mono-tech text-xs overflow-x-auto">
                  <div className="flex items-center justify-between text-[#00D9FF] mb-1.5">
                    <span>Guardrail: {pipelineResult.guardrailStatus}</span>
                    <span>Intent: {pipelineResult.detectedIntent}</span>
                  </div>
                  <pre className="whitespace-pre-wrap break-words text-[11px] leading-relaxed">
                    {pipelineResult.structuredPreview}
                  </pre>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-[#AAB6CC]/12">
              <p className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-slate-800 dark:text-white mb-2">
                <BookOpen className="w-3.5 h-3.5 text-[#0866FF] dark:text-[#00D9FF]" aria-hidden="true" />
                <span>Learning Focus</span>
              </p>
              <p className="text-xs text-slate-600 dark:text-[#AAB6CC]">
                {activeExperiment.resources.join(' · ')}
              </p>
            </div>
          </div>

          {/* CYBER LAB */}
          <div className="rounded-2xl zav-glass p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#00D9FF]/12 border border-[#00D9FF]/30 flex items-center justify-center text-[#0866FF] dark:text-[#00D9FF]">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      Cyber Lab
                    </h3>
                    <p className="font-mono-tech text-xs text-slate-500 dark:text-[#AAB6CC]">
                      Ethical &amp; Defensive Security Education Only
                    </p>
                  </div>
                </div>
              </div>

              {/* Cyber Module Switcher */}
              <div
                role="tablist"
                aria-label="Cyber Lab educational modules"
                className="flex flex-wrap gap-2 p-1 rounded-xl bg-slate-100 dark:bg-[#050B18] border border-slate-200 dark:border-[#AAB6CC]/15 mb-5"
              >
                {CYBER_LAB_MODULES.map((mod, idx) => (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedCyberIdx === idx}
                    onClick={() => setSelectedCyberIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selectedCyberIdx === idx
                        ? 'bg-white dark:bg-[#0F1A33] text-[#0866FF] dark:text-[#00D9FF] shadow-sm'
                        : 'text-slate-600 dark:text-[#AAB6CC] hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {mod.domain}
                  </button>
                ))}
              </div>

              <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-1.5">
                {activeCyber.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-[#AAB6CC] mb-4 leading-relaxed">
                {activeCyber.summary}
              </p>

              <div className="space-y-3 mb-5">
                {activeCyber.defensiveControls.map((ctrl) => (
                  <div
                    key={ctrl.control}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050B18]/85 border border-slate-200 dark:border-[#AAB6CC]/12"
                  >
                    <p className="font-display text-xs font-semibold text-slate-900 dark:text-white">
                      {ctrl.control}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-[#AAB6CC] mt-1">
                      {ctrl.purpose}
                    </p>
                    <code className="block mt-2 font-mono-tech text-[11px] text-[#0866FF] dark:text-[#00D9FF] break-all">
                      {ctrl.headerOrPractice}
                    </code>
                  </div>
                ))}
              </div>

              {/* Educational Passphrase Entropy Estimator */}
              <div className="pt-4 border-t border-slate-200 dark:border-[#AAB6CC]/12">
                <label
                  htmlFor="cyber-lab-passphrase"
                  className="block font-display text-xs font-semibold text-slate-900 dark:text-white mb-2"
                >
                  Client-Side Passphrase Entropy Estimator (Do not enter real passwords)
                </label>
                <input
                  id="cyber-lab-passphrase"
                  type="text"
                  value={passphraseInput}
                  onChange={(e) => setPassphraseInput(e.target.value)}
                  placeholder="Enter a hypothetical sample phrase..."
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-[#050B18] border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0866FF]"
                />
                <div className="mt-3 p-3 rounded-lg bg-slate-100 dark:bg-[#050B18] border border-slate-200 dark:border-[#AAB6CC]/15 text-xs space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech">
                    <span className="text-slate-800 dark:text-white">
                      Strength: <strong>{passphraseResult.strengthLabel}</strong>
                    </span>
                    <span className="text-[#0866FF] dark:text-[#00D9FF] tabular-nums">
                      ~{passphraseResult.entropyBits} bits ({passphraseResult.length} chars)
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-[#AAB6CC]">
                    {passphraseResult.recommendations[0]}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-[#AAB6CC]/12">
              <p className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-slate-800 dark:text-white mb-2">
                <BookOpen className="w-3.5 h-3.5 text-[#0866FF] dark:text-[#00D9FF]" aria-hidden="true" />
                <span>Defensive Resources</span>
              </p>
              <p className="text-xs text-slate-600 dark:text-[#AAB6CC]">
                {activeCyber.resources.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
