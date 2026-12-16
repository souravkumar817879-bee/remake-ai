import React from 'react';
import { ArrowRight, Camera, Cpu, Hammer, Recycle, ShieldCheck, Sprout } from 'lucide-react';
import { AppView } from '../types/analysis';

interface LandingPageProps {
  onNavigate: (view: AppView) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col">
      <section className="py-16 sm:py-24 px-4 sm:px-6 border-b border-[#E2E8E4] bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCE8DF] text-[#1B4332] text-xs font-semibold mb-6">
            <Sprout className="w-3.5 h-3.5" />
            <span>AI-Powered Circular Design Assistant</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1E2421] mb-6 leading-[1.12]">
            Give Waste a <span className="text-[#1B4332]">Second Life.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#526058] max-w-2xl mx-auto mb-9 leading-relaxed">
            Snap a photo of any unused household item. ReMake AI identifies its material and
            condition, generates three practical upcycling builds with step-by-step guides, and
            provides responsible recycling advice.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => onNavigate('analyzer')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#1B4332] text-white font-semibold text-base hover:bg-[#2D6A4F] transition-colors shadow-sm"
            >
              <span>Start ReMaking</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('about')}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#F8F9F6] text-[#1E2421] font-medium text-base border border-[#E2E8E4] hover:bg-[#EFF3F0] transition-colors"
            >
              How It Helps
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2421] mb-3">
            From Clutter to Useful in Three Steps
          </h2>
          <p className="text-sm sm:text-base text-[#526058] max-w-xl mx-auto">
            No account required. Turn everyday jars, bottles, cardboard, and textiles into functional household items.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-2xl border border-[#E2E8E4] shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-[#DCE8DF] text-[#1B4332] flex items-center justify-center mb-5">
              <Camera className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] block mb-1">
              Step 01
            </span>
            <h3 className="text-lg font-bold text-[#1E2421] mb-2">Capture or Upload</h3>
            <p className="text-sm text-[#526058] leading-relaxed">
              Take a photo of an empty container, worn garment, or spare packaging right from your phone or desktop.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#E2E8E4] shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-[#DCE8DF] text-[#1B4332] flex items-center justify-center mb-5">
              <Cpu className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] block mb-1">
              Step 02
            </span>
            <h3 className="text-lg font-bold text-[#1E2421] mb-2">AI Material & Vision Scan</h3>
            <p className="text-sm text-[#526058] leading-relaxed">
              Gemini Vision detects the object type, likely material composition, and visible condition to tailor safe ideas.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#E2E8E4] shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-[#DCE8DF] text-[#1B4332] flex items-center justify-center mb-5">
              <Hammer className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] block mb-1">
              Step 03
            </span>
            <h3 className="text-lg font-bold text-[#1E2421] mb-2">Build or Recycle Right</h3>
            <p className="text-sm text-[#526058] leading-relaxed">
              Pick one of three tailored DIY guides with tools, timing, and safety notes—or follow local recycling prep tips.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 bg-[#EFF3F0] border-t border-[#E2E8E4]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2421] mb-4">
                Practical Sustainability Without Guesswork
              </h2>
              <p className="text-sm sm:text-base text-[#526058] leading-relaxed mb-6">
                Most recyclable or reusable household items end up in landfills simply because people
                aren&apos;t sure how to repurpose them safely or prepare them for municipal sorting.
              </p>
              <button
                onClick={() => onNavigate('analyzer')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#2D6A4F] transition-colors"
              >
                <span>Try the Analyzer Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#E2E8E4]">
                <ShieldCheck className="w-5 h-5 text-[#1B4332] mb-2.5" />
                <h3 className="font-semibold text-sm text-[#1E2421] mb-1">Safety-First Guidance</h3>
                <p className="text-xs text-[#526058] leading-relaxed">
                  Filters out toxic heating or unsafe chemical container reuse, highlighting clear handling precautions.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E2E8E4]">
                <Recycle className="w-5 h-5 text-[#1B4332] mb-2.5" />
                <h3 className="font-semibold text-sm text-[#1E2421] mb-1">Cleaner Recycling Streams</h3>
                <p className="text-xs text-[#526058] leading-relaxed">
                  Provides material-specific preparation advice when an object is too worn for reuse.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E2E8E4]">
                <Hammer className="w-5 h-5 text-[#1B4332] mb-2.5" />
                <h3 className="font-semibold text-sm text-[#1E2421] mb-1">Household Tools Only</h3>
                <p className="text-xs text-[#526058] leading-relaxed">
                  Prioritizes simple builds requiring basic items like scissors, tape, string, or soil.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E2E8E4]">
                <Sprout className="w-5 h-5 text-[#1B4332] mb-2.5" />
                <h3 className="font-semibold text-sm text-[#1E2421] mb-1">Privacy by Design</h3>
                <p className="text-xs text-[#526058] leading-relaxed">
                  No sign-up wall and zero permanent storage of your personal household photographs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
