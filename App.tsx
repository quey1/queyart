import React from 'react';
import ImageEditor from './components/ImageEditor';
import { Zap } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-banana-400 to-banana-600 p-2 rounded-lg text-white">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 tracking-tight">
              Nano<span className="text-banana-600">Edit</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-banana-50 text-banana-700 text-xs font-semibold rounded-full border border-banana-200">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Gemini 2.5 Flash Active
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-3xl mx-auto text-center pt-12 pb-4 px-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Edit images with <span className="text-banana-500 underline decoration-banana-300 decoration-4 underline-offset-4">words</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-xl mx-auto">
            Upload an image, describe the change, and let the Nano Banana model do the rest. 
            Fast, efficient, and surprisingly creative.
          </p>
        </div>
        
        <ImageEditor />
      </main>
    </div>
  );
}

export default App;
