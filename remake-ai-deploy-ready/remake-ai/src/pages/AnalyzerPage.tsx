import React, { useState } from 'react';
import {
  Sparkles,
  Loader2,
  AlertTriangle,
  Package,
  Layers,
  Activity,
  Clock,
  BarChart,
  ArrowRight,
  Recycle,
  RotateCcw,
  FlaskConical
} from 'lucide-react';
import { ImageUploader } from '../components/ImageUploader';
import { AnalysisResult, UpcycleIdea, validateAnalysisResult } from '../types/analysis';
import { DEMO_ANALYSIS_RESULT } from '../utils/demoData';

interface AnalyzerPageProps {
  imagePreview: string | null;
  imageBase64: string | null;
  imageMimeType: string | null;
  analysisResult: AnalysisResult | null;
  isDemoMode: boolean;
  onImageChange: (base64: string | null, mimeType: string | null, preview: string | null) => void;
  onAnalysisComplete: (result: AnalysisResult, demo: boolean) => void;
  onSelectIdea: (idea: UpcycleIdea) => void;
  onResetAll: () => void;
}

export const AnalyzerPage: React.FC<AnalyzerPageProps> = ({
  imagePreview,
  imageBase64,
  imageMimeType,
  analysisResult,
  isDemoMode,
  onImageChange,
  onAnalysisComplete,
  onSelectIdea,
  onResetAll
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isApiKeyMissing, setIsApiKeyMissing] = useState(false);

  const handleAnalyze = async () => {
    if (!imageBase64 || !imageMimeType) return;

    setIsLoading(true);
    setErrorMsg(null);
    setIsApiKeyMissing(false);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          mimeType: imageMimeType
        })
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setIsApiKeyMissing(true);
        setErrorMsg(
          'Backend API route (/api/analyze) is unreachable in pure Vite dev mode or GEMINI_API_KEY is not configured. Run with `vercel dev` or test using Demo Mode below.'
        );
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        if (data?.error === 'MISSING_API_KEY') {
          setIsApiKeyMissing(true);
          setErrorMsg(
            'Server Setup Required: GEMINI_API_KEY is missing in environment variables. Add it to .env.local or Vercel settings, or preview the workflow using Demo Mode.'
          );
        } else {
          setErrorMsg(data?.message || 'Unable to analyze the image. Please try again.');
        }
        return;
      }

      if (!validateAnalysisResult(data)) {
        setErrorMsg('Received an unexpected response format from the AI service. Please retry.');
        return;
      }

      onAnalysisComplete(data, false);
    } catch {
      setIsApiKeyMissing(true);
      setErrorMsg(
        'Could not connect to /api/analyze. Ensure the serverless backend is running with GEMINI_API_KEY set, or try Demo Mode.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleRunDemoMode = () => {
    setErrorMsg(null);
    setIsApiKeyMissing(false);
    onAnalysisComplete(DEMO_ANALYSIS_RESULT, true);
  };

  const getDifficultyColor = (difficulty: UpcycleIdea['difficulty']) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-[#DCE8DF] text-[#1B4332]';
      case 'Medium':
        return 'bg-amber-100 text-amber-900';
      case 'Hard':
        return 'bg-orange-100 text-orange-900';
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E2421]">
            Object Sustainability Analyzer
          </h1>
          <p className="text-sm text-[#526058] mt-1">
            Upload a clear photo of an unused item to identify its material and discover three safe reuse projects.
          </p>
        </div>

        {(imagePreview || analysisResult) && (
          <button
            onClick={onResetAll}
            disabled={isLoading}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-[#E2E8E4] text-[#1E2421] hover:bg-[#EFF3F0] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Analyze Another Object</span>
          </button>
        )}
      </div>

      <div className="mb-8">
        <ImageUploader
          previewUrl={imagePreview}
          onImageSelected={(base64, mimeType, preview) => {
            setErrorMsg(null);
            setIsApiKeyMissing(false);
            onImageChange(base64, mimeType, preview);
          }}
          onClearImage={onResetAll}
          disabled={isLoading}
        />

        {imagePreview && !analysisResult && (
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleAnalyze}
              disabled={isLoading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#1B4332] text-white font-semibold text-base hover:bg-[#2D6A4F] disabled:opacity-60 transition-colors shadow-xs"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Analyzing Object with Gemini Vision...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Analyze Object</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-8 p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-sm mb-1">
                {isApiKeyMissing ? 'API Configuration Notice' : 'Analysis Error'}
              </h3>
              <p className="text-sm text-amber-900 leading-relaxed mb-3">{errorMsg}</p>

              {isApiKeyMissing && (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleRunDemoMode}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#2D6A4F] transition-colors"
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>Load Sample Demo Analysis</span>
                  </button>
                  <span className="text-xs text-amber-800">
                    (Clearly labeled sample output — does not call live Gemini API)
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {analysisResult && (
        <div className="space-y-8 animate-fadeIn">
          {isDemoMode && (
            <div className="p-3.5 rounded-xl bg-[#DCE8DF] border border-[#B8D1C0] text-[#1B4332] text-xs font-medium flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 shrink-0" />
                <span>
                  <strong>Demo Mode Active:</strong> Displaying sample pre-structured data because live Gemini API credentials are not configured.
                </span>
              </div>
            </div>
          )}

          <section aria-label="Object Identification">
            <h2 className="text-lg font-bold text-[#1E2421] mb-3">Object Identification</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#E2E8E4] shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#526058] mb-1.5">
                  <Package className="w-4 h-4 text-[#1B4332]" />
                  <span>Detected Object</span>
                </div>
                <p className="text-base font-bold text-[#1E2421]">{analysisResult.object_name}</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E2E8E4] shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#526058] mb-1.5">
                  <Layers className="w-4 h-4 text-[#1B4332]" />
                  <span>Likely Material</span>
                </div>
                <p className="text-base font-bold text-[#1E2421]">{analysisResult.material}</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E2E8E4] shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#526058] mb-1.5">
                  <Activity className="w-4 h-4 text-[#1B4332]" />
                  <span>Visible Condition</span>
                </div>
                <p className="text-base font-bold text-[#1E2421]">{analysisResult.condition}</p>
              </div>
            </div>
          </section>

          <section aria-label="Reuse and Upcycling Ideas">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-[#1E2421]">
                3 Practical Second-Life Ideas
              </h2>
              <span className="text-xs text-[#526058]">Select an idea for step-by-step instructions</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {analysisResult.suggestions.map((idea, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-[#E2E8E4] p-6 shadow-xs flex flex-col justify-between hover:border-[#2D6A4F] transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getDifficultyColor(
                          idea.difficulty
                        )}`}
                      >
                        {idea.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#526058]">
                        <Clock className="w-3.5 h-3.5" />
                        {idea.estimated_time}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#1E2421] mb-2">{idea.title}</h3>
                    <p className="text-sm text-[#526058] leading-relaxed mb-5">
                      {idea.description}
                    </p>
                  </div>

                  <button
                    onClick={() => onSelectIdea(idea)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F8F9F6] text-[#1B4332] border border-[#DCE8DF] font-semibold text-sm hover:bg-[#1B4332] hover:text-white transition-colors"
                  >
                    <BarChart className="w-4 h-4" />
                    <span>View Step-by-Step Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-[#EFF3F0] rounded-2xl border border-[#D4DFD8] p-6">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#1B4332] text-white flex items-center justify-center shrink-0">
                <Recycle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1E2421] mb-1">
                  Responsible Recycling Guidance
                </h3>
                <p className="text-sm text-[#3A4640] leading-relaxed">
                  {analysisResult.recycling_advice}
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
