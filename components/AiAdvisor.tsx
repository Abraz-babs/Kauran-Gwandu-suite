
import React, { useState } from 'react';
import { KEBBI_LGAS } from '../constants';
import { analyzeLGAStrategy } from '../services/geminiService';
import { ThemeType } from '../types';
import { Bot, MapPin, Send, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AiAdvisorProps {
  theme: ThemeType;
}

const AiAdvisor: React.FC<AiAdvisorProps> = ({ theme }) => {
  const [selectedLgaId, setSelectedLgaId] = useState<string>(KEBBI_LGAS[0].id);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isDark = theme === 'NAVY_CRYSTAL';

  const handleAnalysis = async () => {
    setLoading(true);
    setAnalysis(null);
    const lga = KEBBI_LGAS.find(l => l.id === selectedLgaId);
    if (lga) {
      const result = await analyzeLGAStrategy(lga);
      setAnalysis(result);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col animate-fade-in pb-12">
      <div className="text-center mb-8">
        <h2 className={`text-3xl font-bold flex items-center justify-center gap-3 american-header ${isDark ? 'text-white' : 'text-gray-800'}`}>
          <Bot className={isDark ? 'text-crystal-gold' : 'text-emerald-600'} size={32} />
          Kauran Gwandu Strategic Agent
        </h2>
        <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          Select an LGA where support is weak or uncertain to generate a tailored winning strategy.
        </p>
      </div>

      <div className={`rounded-xl shadow-lg overflow-hidden border flex flex-col md:flex-row min-h-[500px] transition-all duration-300 ${
        isDark ? 'crystal-card border-white/10' : 'bg-white border-gray-100'
      }`}>
        {/* Sidebar Selection */}
        <div className={`w-full md:w-1/3 p-6 border-r overflow-y-auto max-h-[600px] transition-colors ${
          isDark ? 'bg-navy-900/40 border-white/5' : 'bg-gray-50 border-gray-100'
        }`}>
          <label className={`block text-xs font-bold uppercase tracking-wider mb-4 ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
            Target Location
          </label>
          <div className="space-y-2">
            {KEBBI_LGAS.map((lga) => (
              <button
                key={lga.id}
                onClick={() => setSelectedLgaId(lga.id)}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between transition-all transform active:scale-95 ${
                  selectedLgaId === lga.id 
                  ? (isDark ? 'bg-crystal-gold text-navy-900 shadow-lg' : 'bg-emerald-600 text-white shadow-md') 
                  : (isDark ? 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200')
                }`}
              >
                <div>
                  <span className="font-bold block text-sm">{lga.name}</span>
                  <span className={`text-[10px] uppercase font-bold tracking-tight ${selectedLgaId === lga.id ? (isDark ? 'text-navy-800' : 'text-emerald-100') : 'text-gray-500'}`}>
                    {lga.emirate}
                  </span>
                </div>
                {lga.pastSupportLevel < 50 && (
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" title="Vulnerable Area"></span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="w-full md:w-2/3 p-8 flex flex-col">
          {loading ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
              <Loader2 className={`animate-spin mb-4 ${isDark ? 'text-crystal-gold' : 'text-emerald-600'}`} size={40} />
              <p className="font-medium">Synthesizing ground intelligence...</p>
              <p className="text-xs mt-1">Calculating narrative trajectories...</p>
            </div>
          ) : analysis ? (
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <div className={`prose max-w-none ${isDark ? 'prose-invert prose-emerald text-gray-200' : 'prose-emerald text-gray-800'}`}>
                <ReactMarkdown>{analysis}</ReactMarkdown>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className={`p-4 rounded-full mb-4 ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
                <MapPin size={48} className={isDark ? 'text-gray-600' : 'text-gray-300'} />
              </div>
              <p className={`font-medium ${isDark ? 'text-gray-400' : 'text-gray-800'}`}>Ready to analyze {KEBBI_LGAS.find(l => l.id === selectedLgaId)?.name}.</p>
              <p className={`text-sm mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Strategic insights will appear here.</p>
            </div>
          )}

          <div className={`mt-6 pt-6 border-t ${isDark ? 'border-white/10' : 'border-gray-100'}`}>
            <button
              onClick={handleAnalysis}
              disabled={loading}
              className={`w-full font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${
                isDark 
                  ? 'bg-crystal-gold text-navy-900 shadow-lg shadow-crystal-gold/10 hover:brightness-110' 
                  : 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" /> Consultating AI Strategist...
                </>
              ) : (
                <>
                  <Bot size={20} /> Generate Re-election Strategy
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiAdvisor;
