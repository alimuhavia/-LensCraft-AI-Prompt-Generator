import React, { useState } from 'react';
import { Copy, Check, RotateCcw, Sparkles } from 'lucide-react';
import { ImageFile } from '../types';

interface ResultSectionProps {
  imageFile: ImageFile;
  prompt: string;
  onReset: () => void;
}

const ResultSection: React.FC<ResultSectionProps> = ({ imageFile, prompt, onReset }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in flex flex-col md:flex-row gap-8 items-start">
      
      {/* Image Preview */}
      <div className="w-full md:w-1/3 flex flex-col gap-4">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-slate-700 bg-slate-800">
          <img
            src={imageFile.previewUrl}
            alt="Uploaded analysis"
            className="w-full h-auto object-cover max-h-[400px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
          <div className="absolute bottom-3 left-3 pointer-events-none">
            <span className="text-xs font-medium text-white/80 bg-black/40 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
              Original Image
            </span>
          </div>
        </div>
        
        <button
          onClick={onReset}
          className="w-full py-3 px-4 flex items-center justify-center gap-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all border border-transparent hover:border-slate-700"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Upload New Image</span>
        </button>
      </div>

      {/* Generated Prompt */}
      <div className="w-full md:w-2/3 flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-bold text-white">Generated Prompt</h2>
        </div>

        <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl opacity-75 blur opacity-30"></div>
            <div className="relative bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-xl">
                <div className="prose prose-invert max-w-none">
                    <p className="text-slate-100 text-lg leading-relaxed whitespace-pre-wrap font-medium">
                        {prompt}
                    </p>
                </div>
            </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={handleCopy}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300
              ${copied 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/50' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40'
              }
            `}
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" />
                <span>Copied to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                <span>Copy Prompt</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 mt-4">
             <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Usage Tips</h3>
             <ul className="text-sm text-slate-400 space-y-1 list-disc list-inside">
                <li>Paste this into Midjourney, DALL-E 3, or Stable Diffusion.</li>
                <li>Feel free to add specific details (e.g., "aspect ratio 16:9") to the end.</li>
                <li>The AI focuses on visual description, style, and lighting.</li>
             </ul>
        </div>
      </div>

    </div>
  );
};

export default ResultSection;