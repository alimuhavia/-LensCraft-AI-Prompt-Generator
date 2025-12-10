import React from 'react';
import { Camera, Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 flex flex-col items-center justify-center text-center space-y-3">
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-2xl shadow-lg shadow-indigo-500/20">
        <Camera className="w-8 h-8 text-white" />
      </div>
      <div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 via-white to-purple-200">
          LensCraft AI
        </h1>
        <p className="text-slate-400 text-sm mt-1 max-w-md mx-auto">
          Turn any photo into a professional AI prompt. Recreate styles, lighting, and vibes instantly.
        </p>
      </div>
    </header>
  );
};

export default Header;