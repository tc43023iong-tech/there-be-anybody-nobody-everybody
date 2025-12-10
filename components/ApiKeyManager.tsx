import React, { useState, useEffect } from 'react';
import { Key, Lock, ExternalLink } from 'lucide-react';

interface ApiKeyManagerProps {
  onReady: () => void;
}

const ApiKeyManager: React.FC<ApiKeyManagerProps> = ({ onReady }) => {
  const [hasKey, setHasKey] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    try {
      if (window.aistudio && window.aistudio.hasSelectedApiKey) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
        if (selected) {
          onReady();
        }
      }
    } catch (e) {
      console.error("Error checking API key status", e);
    } finally {
      setChecking(false);
    }
  };

  const handleSelectKey = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
      // Assume success after dialog interaction as per guidelines
      setHasKey(true);
      onReady();
    }
  };

  if (checking) return null;

  if (hasKey) {
    return (
      <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 px-4 py-2 rounded-lg flex items-center gap-2 text-sm mb-4">
        <Key size={16} />
        <span>API Key active (Gemini 3 Pro)</span>
      </div>
    );
  }

  return (
    <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-6 text-center shadow-sm">
      <div className="flex justify-center mb-4">
        <div className="bg-orange-100 p-3 rounded-full">
          <Lock className="text-orange-500" size={32} />
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">Unlock Zootopia Visualization</h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        To generate high-quality 1K, 2K, or 4K images using the <strong>Nano Banana Pro (Gemini 3 Pro)</strong> model, you need to select a paid API key.
      </p>
      
      <div className="flex flex-col items-center gap-3">
        <button
          onClick={handleSelectKey}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
        >
          <Key size={18} />
          Select API Key
        </button>
        
        <a 
          href="https://ai.google.dev/gemini-api/docs/billing" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs text-orange-600 hover:text-orange-800 flex items-center gap-1 mt-2"
        >
          <ExternalLink size={12} />
          Read Billing Documentation
        </a>
      </div>
    </div>
  );
};

export default ApiKeyManager;