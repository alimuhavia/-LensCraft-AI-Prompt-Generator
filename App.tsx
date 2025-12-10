import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultSection from './components/ResultSection';
import LoadingOverlay from './components/LoadingOverlay';
import { AppState, ImageFile } from './types';
import { generateImagePrompt } from './services/geminiService';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedImage, setSelectedImage] = useState<ImageFile | null>(null);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleImageSelected = async (image: ImageFile) => {
    setSelectedImage(image);
    setAppState(AppState.ANALYZING);
    setErrorMsg(null);

    try {
      const prompt = await generateImagePrompt(image.base64, image.file.type);
      setGeneratedPrompt(prompt);
      setAppState(AppState.SUCCESS);
    } catch (error) {
      console.error("Failed to analyze image:", error);
      setErrorMsg("Failed to analyze the image. Please try again or use a different photo.");
      setAppState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setSelectedImage(null);
    setGeneratedPrompt("");
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#0f172a] text-slate-50 selection:bg-indigo-500/30">
        
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow flex flex-col">
          <Header />

          <main className="flex-grow flex flex-col items-center justify-center py-8 w-full">
            
            {appState === AppState.IDLE && (
               <div className="w-full animate-fade-in-up">
                 <ImageUploader 
                    onImageSelected={handleImageSelected} 
                    isLoading={false} 
                 />
                 <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                    {['Style Transfer', 'Lighting Analysis', 'Pose Recreation'].map((feature, i) => (
                        <div key={i} className="bg-slate-800/40 border border-slate-700/50 p-4 rounded-xl text-center">
                            <span className="text-slate-300 font-medium text-sm">{feature}</span>
                        </div>
                    ))}
                 </div>
               </div>
            )}

            {appState === AppState.ANALYZING && (
              <LoadingOverlay />
            )}

            {appState === AppState.SUCCESS && selectedImage && (
              <ResultSection 
                imageFile={selectedImage} 
                prompt={generatedPrompt} 
                onReset={handleReset} 
              />
            )}

            {appState === AppState.ERROR && (
               <div className="text-center space-y-6 max-w-md mx-auto animate-fade-in">
                  <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl flex flex-col items-center gap-3">
                    <AlertCircle className="w-10 h-10 text-red-400" />
                    <h3 className="text-lg font-semibold text-red-200">Analysis Failed</h3>
                    <p className="text-red-200/70 text-sm">{errorMsg}</p>
                  </div>
                  <button 
                    onClick={handleReset}
                    className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors border border-slate-700"
                  >
                    Try Again
                  </button>
               </div>
            )}

          </main>
        </div>

        <footer className="w-full py-6 text-center text-slate-500 text-sm border-t border-slate-800/50 bg-[#0f172a]">
          <p>© {new Date().getFullYear()} LensCraft AI. Powered by Gemini 2.5 Flash.</p>
        </footer>
    </div>
  );
};

export default App;