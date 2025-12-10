import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingOverlay: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-12 animate-fade-in">
      <div className="relative">
        <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 animate-pulse rounded-full"></div>
        <Loader2 className="w-12 h-12 text-indigo-400 animate-spin relative z-10" />
      </div>
      <div className="text-center space-y-1">
        <h3 className="text-xl font-semibold text-white">Analyzing Image</h3>
        <p className="text-slate-400">Extracting style, lighting, and composition...</p>
      </div>
    </div>
  );
};

export default LoadingOverlay;