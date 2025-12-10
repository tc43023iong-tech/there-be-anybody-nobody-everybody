import React, { useState } from 'react';
import { ImageSize } from '../types';
import { generateZootopiaImage } from '../services/geminiService';
import { Image as ImageIcon, Loader2, Download, AlertTriangle } from 'lucide-react';
import ApiKeyManager from './ApiKeyManager';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>(ImageSize.SIZE_1K);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isKeyReady, setIsKeyReady] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageUrl = await generateZootopiaImage(prompt, size);
      setGeneratedImage(imageUrl);
    } catch (err: any) {
      setError(err.message || "Failed to generate image. Please try again.");
      // If requested entity was not found, it might be a key issue (as per guidelines)
      if (err.message && err.message.includes("Requested entity was not found")) {
        setIsKeyReady(false); // Force re-selection
        setError("API Key issue detected. Please select your key again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-purple-100">
        <div className="bg-purple-600 p-6 text-white">
          <h2 className="text-2xl font-bold flex items-center gap-2 brand-font">
            <ImageIcon />
            Zootopia History Visualizer
          </h2>
          <p className="text-purple-100 mt-1">
            See how the city looked "80 years ago" with AI generation.
          </p>
        </div>

        <div className="p-6 md:p-8">
          <ApiKeyManager onReady={() => setIsKeyReady(true)} />

          {isKeyReady && (
            <div className="space-y-6">
              {/* Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Describe the scene (Past or Present)
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., A busy street in the Rainforest District with retro cars, or a small fox selling popsicles..."
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all h-32 resize-none bg-gray-50"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Image Resolution
                    </label>
                    <div className="flex flex-col gap-2">
                      {Object.values(ImageSize).map((s) => (
                        <label
                          key={s}
                          className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                            size === s
                              ? 'border-purple-500 bg-purple-50 text-purple-700'
                              : 'border-gray-200 hover:border-purple-200'
                          }`}
                        >
                          <span className="font-medium">{s} Resolution</span>
                          <input
                            type="radio"
                            name="size"
                            value={s}
                            checked={size === s}
                            onChange={() => setSize(s)}
                            className="text-purple-600 focus:ring-purple-500 h-4 w-4"
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <button
                    onClick={handleGenerate}
                    disabled={isLoading || !prompt.trim()}
                    className={`w-full py-3 px-6 rounded-xl font-bold text-lg shadow-lg transition-all transform active:scale-95 ${
                      isLoading || !prompt.trim()
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 hover:shadow-purple-500/30'
                    }`}
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <Loader2 className="animate-spin" />
                        Generating...
                      </div>
                    ) : (
                      'Visualize!'
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 flex items-center gap-3">
                  <AlertTriangle size={20} />
                  <p>{error}</p>
                </div>
              )}

              {/* Result Area */}
              {generatedImage && (
                <div className="mt-8 animate-fade-in">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 brand-font">Result</h3>
                  <div className="relative group rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-gray-100">
                    <img
                      src={generatedImage}
                      alt="Generated Zootopia Scene"
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <a
                        href={generatedImage}
                        download="zootopia-generated.png"
                        className="bg-white text-purple-900 px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-purple-50 transform hover:scale-105 transition-all"
                      >
                        <Download size={20} />
                        Download Image
                      </a>
                    </div>
                  </div>
                  <div className="mt-2 text-right text-xs text-gray-400">
                    Generated with Gemini 3 Pro ({size})
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;