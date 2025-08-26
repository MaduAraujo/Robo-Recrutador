import React, { useState, useCallback, useEffect } from 'react';
import { analyzeResumeAndJob } from './services/geminiService';
import { parseFile } from './services/fileParser';
import type { AnalysisResult } from './types';
import AnalysisResultDisplay from './components/AnalysisResult';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [jobDescription, setJobDescription] = useState<string>('');
  const [resume, setResume] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [inputMode, setInputMode] = useState<'text' | 'file'>('text');
  const [fileName, setFileName] = useState<string>('');
  const [isParsing, setIsParsing] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // State for the live editor
  const [editableResume, setEditableResume] = useState<string>('');
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  const handleAnalysis = useCallback(async () => {
    if (!jobDescription || !resume) {
      setError('Por favor, preencha a Vaga e anexe ou cole seu Currículo.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setAnalysisResult(null);

    try {
      const result = await analyzeResumeAndJob(jobDescription, resume);
      setAnalysisResult(result);
      setEditableResume(resume); // Initialize the editor with the resume content
    } catch (err) {
      setError('Ocorreu um erro ao analisar os dados. Por favor, tente novamente.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [jobDescription, resume]);

    const handleClearData = useCallback(() => {
    setJobDescription('');
    setResume('');
    setAnalysisResult(null);
    setError(null);
    setInputMode('text');
    setFileName('');
    setEditableResume('');
    
    const fileInput = document.getElementById('resume-file-upload') as HTMLInputElement;
    if (fileInput) {
        fileInput.value = '';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Debounced effect for real-time analysis
  useEffect(() => {
    // Don't run on initial load or if the content is the same
    if (!analysisResult || editableResume === resume || !jobDescription) {
      return;
    }

    const handler = setTimeout(async () => {
      if (editableResume) {
        setIsUpdating(true);
        try {
          const result = await analyzeResumeAndJob(jobDescription, editableResume);
          setAnalysisResult(result);
        } catch (err) {
          console.error("Real-time update failed:", err);
          // Optionally set a transient error message
        } finally {
          setIsUpdating(false);
        }
      }
    }, 800); // 800ms debounce delay

    return () => {
      clearTimeout(handler);
    };
  }, [editableResume, jobDescription, resume, analysisResult]);
  
  const processFile = async (file: File) => {
    setFileName(file.name);
    setIsParsing(true);
    setError(null);
    setResume('');

    try {
      const text = await parseFile(file);
      setResume(text);
    } catch (err) {
      setError((err as Error).message);
      setFileName('');
    } finally {
      setIsParsing(false);
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  const removeFile = () => {
    setFileName('');
    setResume('');
    const fileInput = document.getElementById('resume-file-upload') as HTMLInputElement;
    if (fileInput) {
        fileInput.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };


  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-300">
      <main className="container mx-auto px-4 py-8 md:py-16">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-100">
            🤖 <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">Robô Recrutador</span>
          </h1>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            Cole a vaga e seu currículo para uma análise de compatibilidade com o poder da IA.
          </p>
        </header>

        <div className="max-w-7xl mx-auto bg-slate-800/50 rounded-2xl shadow-2xl shadow-blue-500/10 p-6 md:p-10 border border-slate-700">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <label htmlFor="job-description" className="flex items-center text-lg font-semibold mb-3 text-slate-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Vaga de Interesse
              </label>
              <textarea
                id="job-description"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Cole a descrição completa da vaga aqui..."
                className="w-full h-80 p-4 bg-slate-900 border border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 resize-none text-slate-300 placeholder-slate-500"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-3">
                  <label className="flex items-center text-lg font-semibold text-slate-200">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                      Seu Currículo
                  </label>
                  <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg p-1">
                      <button 
                          onClick={() => setInputMode('text')}
                          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${inputMode === 'text' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
                      >
                          Colar Texto
                      </button>
                      <button 
                          onClick={() => setInputMode('file')}
                          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${inputMode === 'file' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
                      >
                          Anexar Arquivo
                      </button>
                  </div>
              </div>
              
              {inputMode === 'text' ? (
                  <textarea
                      id="resume-text"
                      value={resume}
                      onChange={(e) => {
                          setResume(e.target.value);
                          if (fileName) removeFile();
                      }}
                      placeholder="Cole o conteúdo do seu currículo aqui..."
                      className="w-full h-80 p-4 bg-slate-900 border border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 resize-none text-slate-300 placeholder-slate-500"
                  />
              ) : (
                  <div 
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={`w-full h-80 p-4 bg-slate-900 border-2 border-dashed rounded-lg flex flex-col items-center justify-center text-center transition-colors duration-300 relative ${isDragging ? 'border-sky-500 bg-slate-800/60' : 'border-slate-700 hover:border-sky-600'}`}>
                      <input
                          type="file"
                          id="resume-file-upload"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          onChange={handleFileChange}
                          accept=".pdf,.docx,.txt,.md"
                      />
                      {isParsing ? (
                          <>
                              <Loader />
                              <p className="mt-4 text-slate-400">Processando arquivo...</p>
                          </>
                      ) : fileName ? (
                          <div className="flex flex-col items-center">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <p className="mt-2 font-semibold text-slate-200 break-all px-4">{fileName}</p>
                              <p className="text-sm text-slate-400">Arquivo carregado com sucesso.</p>
                              <button onClick={removeFile} className="mt-4 text-sm text-red-400 hover:text-red-300 font-semibold z-10">Remover</button>
                          </div>
                      ) : (
                           <>
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                              <p className="mt-2 font-semibold text-slate-200">Arraste e solte ou clique para anexar</p>
                              <p className="text-sm text-slate-500">PDF, DOCX, ou TXT</p>
                          </>
                      )}
                  </div>
              )}
            </div>
          </div>

          <div className="mt-10 text-center">
            {analysisResult ? (
                <button
                    onClick={handleClearData}
                    className="px-8 py-4 bg-gradient-to-r from-slate-600 to-slate-700 text-white font-bold text-lg rounded-lg shadow-lg shadow-slate-500/20 hover:shadow-xl hover:shadow-slate-500/30 transform hover:-translate-y-1 transition-all duration-300"
                >
                    Iniciar Nova Análise
                </button>
            ) : (
                <button
                  onClick={handleAnalysis}
                  disabled={isLoading || !jobDescription || !resume}
                  className="px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-lg rounded-lg shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <Loader />
                      <span className="ml-3">Analisando...</span>
                    </div>
                  ) : (
                    'Analisar Compatibilidade'
                  )}
                </button>
            )}
          </div>
          
          {error && <p className="text-center text-red-400 mt-6">{error}</p>}
        </div>

        {analysisResult && (
          <div className="mt-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <AnalysisResultDisplay result={analysisResult} isUpdating={isUpdating}/>
            <div className="bg-slate-800/50 rounded-2xl shadow-2xl shadow-blue-500/10 p-6 md:p-10 border border-slate-700 animate-fade-in lg:sticky lg:top-8">
                <h2 className="text-2xl font-bold text-slate-100 mb-4 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Otimize em Tempo Real
                    {isUpdating && <span className="ml-3"><Loader /></span>}
                </h2>
                 <p className="text-slate-400 mb-4">
                    Edite seu currículo abaixo. A análise será atualizada automaticamente para refletir suas mudanças.
                </p>
                <textarea
                    value={editableResume}
                    onChange={(e) => setEditableResume(e.target.value)}
                    placeholder="Edite seu currículo aqui..."
                    className="w-full h-96 p-4 bg-slate-900 border border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 resize-y text-slate-300 placeholder-slate-500"
                />
            </div>
          </div>
        )}

      </main>
       <footer className="text-center py-8 text-slate-500 text-sm">
          <p>Powered by Google Gemini API</p>
        </footer>
    </div>
  );
};

export default App;