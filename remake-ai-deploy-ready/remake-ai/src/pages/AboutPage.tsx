import React from 'react';
import { ArrowRight, Leaf, Recycle, ShieldCheck, Sparkles } from 'lucide-react';
import { AppView } from '../types/analysis';

interface AboutPageProps {
  onNavigate: (view: AppView) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full">
      <div className="bg-white rounded-2xl border border-[#E2E8E4] p-7 sm:p-10 shadow-xs mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DCE8DF] text-[#1B4332] text-xs font-semibold mb-4">
          <Leaf className="w-3.5 h-3.5" />
          <span>Our Mission</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-[#1E2421] mb-4">
          Closing the Loop on Everyday Household Waste
        </h1>

        <p className="text-base text-[#526058] leading-relaxed mb-5">
          Every day, millions of durable containers, cardboard boxes, glass jars, and textiles are
          discarded after a single use. While recycling is important, mechanical recycling still
          requires substantial energy and water—and contamination from uncleaned or mixed materials
          frequently sends entire batches to landfills.
        </p>

        <p className="text-base text-[#526058] leading-relaxed">
          <strong>ReMake AI</strong> applies the waste-hierarchy principle of{' '}
          <em>Reuse Before Recycle</em>. By combining multimodal computer vision with practical
          circular design guidance, we empower anyone to look at an unused object and immediately
          see safe, functional ways to extend its lifespan at home.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-[#E2E8E4]">
          <Sparkles className="w-5 h-5 text-[#1B4332] mb-3" />
          <h2 className="font-bold text-base text-[#1E2421] mb-1.5">Accessible Design</h2>
          <p className="text-sm text-[#526058] leading-relaxed">
            Every recommendation is tailored to everyday tools and realistic household time commitments.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#E2E8E4]">
          <ShieldCheck className="w-5 h-5 text-[#1B4332] mb-3" />
          <h2 className="font-bold text-base text-[#1E2421] mb-1.5">Responsible Guardrails</h2>
          <p className="text-sm text-[#526058] leading-relaxed">
            Our AI system instructions explicitly prohibit hazardous material transformations and include clear safety precautions.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#E2E8E4]">
          <Recycle className="w-5 h-5 text-[#1B4332] mb-3" />
          <h2 className="font-bold text-base text-[#1E2421] mb-1.5">Honest End-of-Life Advice</h2>
          <p className="text-sm text-[#526058] leading-relaxed">
            When an item is damaged beyond reuse, ReMake AI guides you on how to clean and sort it properly.
          </p>
        </div>
      </div>

      <div className="bg-[#1B4332] text-white rounded-2xl p-7 sm:p-9 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold mb-1.5">Ready to upcycle something today?</h2>
          <p className="text-sm text-[#DCE8DF]">
            Upload a photo and get three custom builds in seconds.
          </p>
        </div>
        <button
          onClick={() => onNavigate('analyzer')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-[#1B4332] font-semibold text-sm hover:bg-[#DCE8DF] transition-colors shrink-0"
        >
          <span>Start ReMaking</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
