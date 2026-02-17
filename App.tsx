
import React, { useState } from 'react';
import { 
  AppState, 
  LightingStyle, 
  CameraPerspective, 
  AspectRatio 
} from './types';
import { 
  ASPECT_RATIOS, 
  LIGHTING_STYLES, 
  CAMERA_PERSPECTIVES 
} from './constants';
import { generateImagePrompt, generateEditedImage } from './services/geminiService';
import { ImageUpload } from './components/ImageUpload';
import { MultiImageUpload } from './components/MultiImageUpload';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    productImages: [],
    styleReference: null,
    aspectRatio: "1:1",
    lighting: LightingStyle.STUDIO,
    perspective: CameraPerspective.EYE_LEVEL,
    generatedPrompt: "",
    isGeneratingPrompt: false,
    isGeneratingImage: false,
    resultImage: null,
    error: null,
  });

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const handleAddProductImage = (base64: string) => {
    updateState({ productImages: [...state.productImages, base64] });
  };

  const handleRemoveProductImage = (index: number) => {
    const newImages = [...state.productImages];
    newImages.splice(index, 1);
    updateState({ productImages: newImages });
  };

  const handleGeneratePrompt = async () => {
    if (state.isGeneratingPrompt) return;
    
    updateState({ isGeneratingPrompt: true, error: null });
    try {
      const prompt = await generateImagePrompt(
        state.lighting,
        state.perspective,
        state.aspectRatio,
        state.styleReference
      );
      updateState({ generatedPrompt: prompt });
    } catch (err) {
      updateState({ error: "Failed to analyze reference and generate prompt. Please try again." });
      console.error(err);
    } finally {
      updateState({ isGeneratingPrompt: false });
    }
  };

  const handleGenerateImage = async () => {
    if (state.productImages.length === 0 || !state.generatedPrompt || state.isGeneratingImage) return;

    updateState({ isGeneratingImage: true, error: null, resultImage: null });
    try {
      const result = await generateEditedImage(
        state.productImages,
        state.generatedPrompt,
        state.aspectRatio
      );
      updateState({ resultImage: result });
    } catch (err) {
      updateState({ error: "Image generation failed. Ensure your API key is valid and you haven't hit rate limits." });
      console.error(err);
    } finally {
      updateState({ isGeneratingImage: false });
    }
  };

  const isReadyForPrompt = state.productImages.length > 0;
  const isReadyForImage = state.productImages.length > 0 && !!state.generatedPrompt;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-gray-200 py-4 px-6 mb-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 text-white p-2 rounded-lg font-bold text-xl">B</div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              BananaShot AI
            </h1>
          </div>
          <p className="text-sm font-medium text-slate-500 hidden sm:block">Professional Multi-Angle Studio</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Configuration (4 cols) */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
              Studio Setup
            </h2>

            {/* Product Multi-Upload */}
            <MultiImageUpload 
              label="1. Product Angles"
              images={state.productImages}
              onUpload={handleAddProductImage}
              onRemove={handleRemoveProductImage}
              maxImages={4}
            />

            {/* Scene Parameters */}
            <div className="space-y-4 pt-2 border-t border-gray-50">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Aspect Ratio</label>
                <select 
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  value={state.aspectRatio}
                  onChange={(e) => updateState({ aspectRatio: e.target.value as AspectRatio })}
                >
                  {ASPECT_RATIOS.map(ar => (
                    <option key={ar.value} value={ar.value}>{ar.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Lighting</label>
                <select 
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  value={state.lighting}
                  onChange={(e) => updateState({ lighting: e.target.value as LightingStyle })}
                >
                  {LIGHTING_STYLES.map(style => (
                    <option key={style} value={style}>{style}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Perspective</label>
                <select 
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  value={state.perspective}
                  onChange={(e) => updateState({ perspective: e.target.value as CameraPerspective })}
                >
                  {CAMERA_PERSPECTIVES.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Style Reference Upload */}
            <ImageUpload 
              label="2. Style Reference (Optional)"
              image={state.styleReference}
              onUpload={(img) => updateState({ styleReference: img })}
            />

            <button
              disabled={!isReadyForPrompt || state.isGeneratingPrompt}
              onClick={handleGeneratePrompt}
              className={`
                w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2
                ${isReadyForPrompt 
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200' 
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'}
              `}
            >
              {state.isGeneratingPrompt ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Analyzing Style...
                </>
              ) : "Draft Scene Prompt"}
            </button>
          </div>
        </aside>

        {/* Right Column: Prompting & Output (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Prompt Editor */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                Scene Description
              </h2>
              {state.styleReference && !state.isGeneratingPrompt && state.generatedPrompt && (
                <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-1 rounded font-bold uppercase tracking-wide">
                  Style analyzed from photo
                </span>
              )}
            </div>
            <textarea 
              value={state.generatedPrompt}
              onChange={(e) => updateState({ generatedPrompt: e.target.value })}
              placeholder="Click 'Draft Scene Prompt' to let AI analyze your style reference and write a professional photography description..."
              className="w-full h-32 bg-slate-50 border border-gray-200 rounded-xl p-4 text-sm resize-none focus:ring-2 focus:ring-purple-500 outline-none transition-all placeholder:italic"
            />
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-500 max-w-sm">
                The AI combines all your product angles to ensure accuracy in the final shot.
              </p>
              <button
                disabled={!isReadyForImage || state.isGeneratingImage}
                onClick={handleGenerateImage}
                className={`
                  w-full sm:w-auto px-8 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2
                  ${isReadyForImage 
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl hover:scale-105 active:scale-95' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'}
                `}
              >
                {state.isGeneratingImage ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Generating Shot...
                  </>
                ) : "Generate Final Image"}
              </button>
            </div>
          </div>

          {/* Results Area */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 min-h-[400px] flex flex-col">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              Studio Output
            </h2>

            {state.error && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
                {state.error}
              </div>
            )}

            <div className="flex-1 rounded-xl bg-slate-50 border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden">
              {state.isGeneratingImage ? (
                <div className="text-center animate-pulse">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
                  </div>
                  <p className="text-slate-600 font-medium">Developing your product shot...</p>
                  <p className="text-slate-400 text-xs mt-1">Merging {state.productImages.length} angles for perfect accuracy</p>
                </div>
              ) : state.resultImage ? (
                <div className="w-full h-full flex items-center justify-center p-4">
                  <img 
                    src={state.resultImage} 
                    alt="Generated output" 
                    className="max-w-full max-h-full rounded-lg shadow-2xl object-contain bg-white" 
                  />
                  <a 
                    href={state.resultImage} 
                    download="banana-shot-output.png"
                    className="absolute bottom-6 right-6 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-colors"
                  >
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                  </a>
                </div>
              ) : (
                <div className="text-center p-8 max-w-xs">
                  <p className="text-slate-400 text-sm">Your final image will be rendered here. Upload product angles and draft a scene prompt to begin.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer / Status */}
      <footer className="fixed bottom-0 w-full glass border-t border-gray-200 py-3 px-6 text-center text-[10px] text-gray-400 uppercase tracking-widest z-40">
        Powered by Gemini • Professional AI Engine • Optimized for E-Commerce
      </footer>
    </div>
  );
};

export default App;
