import React, { useState } from 'react';
import type { AnalysisResult } from '../types';

interface AnalysisResultDisplayProps {
  result: AnalysisResult;
  isUpdating: boolean;
}

const ScoreCircle: React.FC<{ score: number; isUpdating: boolean }> = ({ score, isUpdating }) => {
  const getScoreColor = (s: number) => {
    if (s >= 85) return 'text-green-400';
    if (s >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const strokeColor = getScoreColor(score);

  return (
    <div className="relative w-40 h-40 md:w-48 md:h-48 mx-auto">
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle
          className="text-slate-700"
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r="45"
          cx="50"
          cy="50"
        />
        <circle
          className={`${strokeColor} transition-all duration-500`}
          strokeWidth="10"
          strokeDasharray="282.6"
          strokeDashoffset={282.6 - (score / 100) * 282.6}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r="45"
          cx="50"
          cy="50"
          style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 1.5s ease-out' }}
        />
      </svg>
      <div className={`absolute inset-0 flex flex-col items-center justify-center ${isUpdating ? 'animate-pulse' : ''}`}>
        <span className={`text-4xl md:text-5xl font-bold ${strokeColor}`}>{score}</span>
        <span className="text-sm font-medium text-slate-400">de 100</span>
      </div>
    </div>
  );
};


const AnalysisResultDisplay: React.FC<AnalysisResultDisplayProps> = ({ result, isUpdating }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    if (result.coverLetterDraft) {
      navigator.clipboard.writeText(result.coverLetterDraft).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
      });
    }
  };
  
  return (
    <div className="bg-slate-800/50 rounded-2xl shadow-2xl shadow-blue-500/10 p-6 md:p-10 border border-slate-700 animate-fade-in">
      <h2 className="text-center text-3xl font-bold text-slate-100 mb-10">Resultado da Análise</h2>
      <div className="grid grid-cols-1 gap-8 items-start">
        <div className="flex flex-col items-center text-center p-6 bg-slate-900/50 rounded-lg border border-slate-700">
          <h3 className="text-xl font-semibold text-slate-200 mb-4">Nota de Compatibilidade</h3>
          <ScoreCircle score={result.compatibilityScore} isUpdating={isUpdating} />
          <p className="mt-4 text-slate-400">Esta nota representa o alinhamento geral do seu currículo com os requisitos da vaga.</p>
        </div>

        <div className="flex flex-col gap-8">
            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700">
                <h3 className="text-xl font-semibold text-slate-200 mb-5 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                    Habilidades Técnicas em Comum
                </h3>
                <div className="flex flex-wrap gap-3">
                    {result.technicalSkills.map((skill, index) => (
                        <span key={index} className="text-cyan-300 bg-cyan-500/10 px-3 py-1.5 rounded-full text-sm font-medium">{skill}</span>
                    ))}
                    {result.technicalSkills.length === 0 && <p className="text-slate-400">Nenhuma habilidade técnica em comum detectada.</p>}
                </div>
            </div>
             <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700">
                <h3 className="text-xl font-semibold text-slate-200 mb-5 flex items-center">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Soft Skills em Comum
                </h3>
                <div className="flex flex-wrap gap-3">
                    {result.softSkills.map((skill, index) => (
                        <span key={index} className="text-amber-300 bg-amber-500/10 px-3 py-1.5 rounded-full text-sm font-medium">{skill}</span>
                    ))}
                    {result.softSkills.length === 0 && <p className="text-slate-400">Nenhuma soft skill em comum detectada.</p>}
                </div>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700">
                <h3 className="text-xl font-semibold text-slate-200 mb-5 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    Oportunidades de Melhoria
                </h3>
                <ul className="space-y-4">
                    {result.improvementSuggestions.map((suggestion, index) => (
                        <li key={index} className="text-slate-300 bg-slate-800/60 p-4 rounded-lg flex items-start">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-4 text-sky-400 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            <span>{suggestion}</span>
                        </li>
                    ))}
                     {result.improvementSuggestions.length === 0 && <li className="text-slate-400">Seu currículo parece bem alinhado! Nenhuma sugestão específica no momento.</li>}
                </ul>
            </div>
             {result.coverLetterDraft && (
                <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700">
                    <div className="flex justify-between items-center mb-5">
                        <h3 className="text-xl font-semibold text-slate-200 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Rascunho da Carta de Apresentação
                        </h3>
                        <button 
                            onClick={handleCopy}
                            className="flex items-center px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                        >
                            {isCopied ? (
                                <>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                    Copiado!
                                </>
                            ) : (
                                <>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                    </svg>
                                    Copiar
                                </>
                            )}
                        </button>
                    </div>
                    <div className="text-slate-300 bg-slate-800/60 p-4 rounded-lg whitespace-pre-wrap font-sans text-sm leading-relaxed">
                        {result.coverLetterDraft}
                    </div>
                </div>
            )}
        </div>
      </div>
       <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fade-in 0.7s ease-out forwards;
        }
    `}</style>
    </div>
  );
};

export default AnalysisResultDisplay;