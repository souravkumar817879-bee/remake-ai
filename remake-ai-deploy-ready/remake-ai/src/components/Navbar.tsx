import React from 'react';
import { Leaf, Sparkles } from 'lucide-react';
import { AppView } from '../types/analysis';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  return (
    <header className="sticky top-0 z-30 bg-[#F8F9F6]/90 backdrop-blur-md border-b border-[#E2E8E4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2.5 text-left group focus:outline-none"
          aria-label="ReMake AI Home"
        >
          <div className="w-9 h-9 rounded-xl bg-[#1B4332] text-white flex items-center justify-center transition-transform group-hover:scale-105">
            <Leaf className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight text-[#1E2421] block leading-none">
              ReMake AI
            </span>
            <span className="text-[11px] text-[#526058] font-medium">
              Give Waste a Second Life
            </span>
          </div>
        </button>

        <nav className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => onNavigate('landing')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentView === 'landing'
                ? 'bg-[#DCE8DF] text-[#1B4332]'
                : 'text-[#526058] hover:text-[#1E2421] hover:bg-[#EFF3F0]'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('about')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentView === 'about'
                ? 'bg-[#DCE8DF] text-[#1B4332]'
                : 'text-[#526058] hover:text-[#1E2421] hover:bg-[#EFF3F0]'
            }`}
          >
            About
          </button>
          <button
            onClick={() => onNavigate('analyzer')}
            className="ml-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-[#1B4332] text-white hover:bg-[#2D6A4F] transition-colors shadow-xs"
          >
            <Sparkles className="w-4 h-4" />
            <span>Analyze Object</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
