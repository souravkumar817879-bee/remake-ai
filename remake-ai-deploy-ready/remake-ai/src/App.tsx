import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { AnalyzerPage } from './pages/AnalyzerPage';
import { IdeaDetailsPage } from './pages/IdeaDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { AnalysisResult, AppView, UpcycleIdea } from './types/analysis';

export function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageMimeType, setImageMimeType] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [selectedIdea, setSelectedIdea] = useState<UpcycleIdea | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageChange = (
    base64: string | null,
    mimeType: string | null,
    preview: string | null
  ) => {
    setImageBase64(base64);
    setImageMimeType(mimeType);
    setImagePreview(preview);
    setAnalysisResult(null);
    setSelectedIdea(null);
    setIsDemoMode(false);
  };

  const handleResetAll = () => {
    setImageBase64(null);
    setImageMimeType(null);
    setImagePreview(null);
    setAnalysisResult(null);
    setSelectedIdea(null);
    setIsDemoMode(false);
  };

  const handleSelectIdea = (idea: UpcycleIdea) => {
    setSelectedIdea(idea);
    handleNavigate('details');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F6] text-[#1E2421]">
      <Navbar currentView={currentView} onNavigate={handleNavigate} />

      <main className="flex-1 flex flex-col">
        {currentView === 'landing' && <LandingPage onNavigate={handleNavigate} />}

        {currentView === 'analyzer' && (
          <AnalyzerPage
            imagePreview={imagePreview}
            imageBase64={imageBase64}
            imageMimeType={imageMimeType}
            analysisResult={analysisResult}
            isDemoMode={isDemoMode}
            onImageChange={handleImageChange}
            onAnalysisComplete={(result, demo) => {
              setAnalysisResult(result);
              setIsDemoMode(demo);
            }}
            onSelectIdea={handleSelectIdea}
            onResetAll={handleResetAll}
          />
        )}

        {currentView === 'details' && selectedIdea && analysisResult && (
          <IdeaDetailsPage
            idea={selectedIdea}
            objectName={analysisResult.object_name}
            recyclingAdvice={analysisResult.recycling_advice}
            onBack={() => handleNavigate('analyzer')}
          />
        )}

        {currentView === 'about' && <AboutPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
