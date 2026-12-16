import React from 'react';
import { Leaf } from 'lucide-react';
import { AppView } from '../types/analysis';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-[#E2E8E4] bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-[#1E2421]">
          <Leaf className="w-4 h-4 text-[#1B4332]" />
          <span className="font-semibold text-sm">ReMake AI</span>
          <span className="text-xs text-[#526058]">— Circular Sustainability Assistant</span>
        </div>

        <div className="flex items-center gap-6 text-xs text-[#526058]">
          <button
            onClick={() => onNavigate('landing')}
            className="hover:text-[#1B4332] transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('analyzer')}
            className="hover:text-[#1B4332] transition-colors"
          >
            AI Analyzer
          </button>
          <button
            onClick={() => onNavigate('about')}
            className="hover:text-[#1B4332] transition-colors"
          >
            About & Mission
          </button>
        </div>

        <p className="text-xs text-[#526058]">
          Built for Adaptics – Open Innovation Hackathon (MnM)
        </p>
      </div>
    </footer>
  );
};
