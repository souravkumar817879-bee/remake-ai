import React from 'react';
import {
  ArrowLeft,
  Clock,
  BarChart,
  CheckCircle2,
  ShieldAlert,
  Wrench,
  ListOrdered,
  Recycle
} from 'lucide-react';
import { UpcycleIdea } from '../types/analysis';

interface IdeaDetailsPageProps {
  idea: UpcycleIdea;
  objectName: string;
  recyclingAdvice: string;
  onBack: () => void;
}

export const IdeaDetailsPage: React.FC<IdeaDetailsPageProps> = ({
  idea,
  objectName,
  recyclingAdvice,
  onBack
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 w-full">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#526058] hover:text-[#1B4332] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Suggestions</span>
      </button>

      <div className="bg-white rounded-2xl border border-[#E2E8E4] p-6 sm:p-8 shadow-xs mb-6">
        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#DCE8DF] text-[#1B4332]">
            Source: {objectName}
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-[#F8F9F6] border border-[#E2E8E4] text-[#1E2421]">
            <BarChart className="w-3.5 h-3.5 text-[#1B4332]" />
            Difficulty: {idea.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-[#F8F9F6] border border-[#E2E8E4] text-[#1E2421]">
            <Clock className="w-3.5 h-3.5 text-[#1B4332]" />
            {idea.estimated_time}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#1E2421] mb-3">{idea.title}</h1>
        <p className="text-base text-[#526058] leading-relaxed">{idea.description}</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-6 flex items-start gap-3.5">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <h2 className="text-sm font-bold text-amber-950 mb-1">Safety Notes</h2>
          <p className="text-sm text-amber-900 leading-relaxed">{idea.safety_notes}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="md:col-span-1 bg-white rounded-2xl border border-[#E2E8E4] p-6 shadow-xs h-fit">
          <div className="flex items-center gap-2 text-base font-bold text-[#1E2421] mb-4">
            <Wrench className="w-4 h-4 text-[#1B4332]" />
            <h2>Materials Needed</h2>
          </div>
          <ul className="space-y-2.5">
            {idea.materials.map((material, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm text-[#1E2421]">
                <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
                <span>{material}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 bg-white rounded-2xl border border-[#E2E8E4] p-6 sm:p-7 shadow-xs">
          <div className="flex items-center gap-2 text-base font-bold text-[#1E2421] mb-5">
            <ListOrdered className="w-4 h-4 text-[#1B4332]" />
            <h2>Step-by-Step Instructions</h2>
          </div>

          <ol className="space-y-4">
            {idea.steps.map((step, index) => (
              <li key={index} className="flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#DCE8DF] text-[#1B4332] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <p className="text-sm sm:text-base text-[#1E2421] leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="bg-[#EFF3F0] rounded-2xl border border-[#D4DFD8] p-5 flex items-start gap-3">
        <Recycle className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" />
        <div>
          <h3 className="text-sm font-bold text-[#1E2421] mb-0.5">Prefer to Recycle Instead?</h3>
          <p className="text-xs sm:text-sm text-[#3A4640]">{recyclingAdvice}</p>
        </div>
      </div>
    </div>
  );
};
