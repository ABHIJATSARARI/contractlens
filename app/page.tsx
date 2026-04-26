'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UploadCloud, FileText, AlertTriangle, CheckCircle, Info, Loader2, ArrowRight, ShieldAlert, Sparkles, RefreshCw, ChevronUp, ChevronDown, FileCheck, HardDrive, Box, Search } from 'lucide-react';
import { GoogleGenAI, Type } from '@google/genai';
import { extractWordText } from './actions';
import { diffWords } from 'diff';
import { Joyride, STATUS, Step } from 'react-joyride';

interface Clause {
  originalText: string;
  severity: 'High' | 'Medium' | 'Low';
  explanation: string;
  suggestedRewrite: string;
}

interface AnalysisResult {
  riskScore: number;
  summary: string;
  clauses: Clause[];
}

// Ensure global types for external libraries
declare global {
  interface Window {
    Dropbox?: any;
    gapi?: any;
    google?: any;
  }
}

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 4500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-neutral-950 p-6 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 via-neutral-950 to-neutral-950 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-500/30"
          />
          <div className="absolute inset-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[28px] rotate-6 shadow-[0_0_50px_rgba(99,102,241,0.5)] opacity-90 animate-pulse" />
          <div className="absolute inset-2 bg-neutral-900 rounded-[28px] -rotate-3 border border-indigo-500/50 flex items-center justify-center">
            <ShieldAlert className="w-12 h-12 text-indigo-400" />
            <Search className="w-6 h-6 text-purple-400 absolute ml-5 mt-5 opacity-80" />
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">
          Contract<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Lens</span>
        </h1>
        <p className="text-xl md:text-2xl text-neutral-400 max-w-xl mb-12 leading-relaxed">
          Legal documents belong to lawyers.<br/>
          <span className="text-white font-medium">Clarity belongs to you.</span>
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base text-neutral-300 font-medium">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="flex items-center gap-2 bg-neutral-900/50 px-4 py-2 rounded-full border border-neutral-800 shadow-xl">
            <AlertTriangle className="w-4 h-4 text-rose-400" /> Identify Risks
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="flex items-center gap-2 bg-neutral-900/50 px-4 py-2 rounded-full border border-neutral-800 shadow-xl">
            <RefreshCw className="w-4 h-4 text-indigo-400" /> Plain English
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="flex items-center gap-2 bg-neutral-900/50 px-4 py-2 rounded-full border border-neutral-800 shadow-xl">
            <CheckCircle className="w-4 h-4 text-emerald-400" /> Safer Rewrites
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const DiffViewer = ({ oldText, newText }: { oldText: string, newText: string }) => {
  const diffParts = diffWords(oldText, newText);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mt-2">
      {/* Original with diff highlighting */}
      <div className="bg-red-950/20 border border-red-900/40 p-5 rounded-2xl flex flex-col gap-3 h-full">
        <h4 className="flex items-center gap-2 font-bold text-red-400 text-sm tracking-tight">
          Current Clause (Risky)
        </h4>
        <div className="text-red-100/90 text-sm leading-relaxed whitespace-pre-wrap">
          {diffParts.map((part, index) => {
            if (part.added) return null; // Only show removed or unchanged
            if (part.removed) {
              return <span key={index} className="bg-red-500/30 text-red-200 line-through rounded px-1">{part.value}</span>;
            }
            return <span key={index} className="text-neutral-400">{part.value}</span>;
          })}
        </div>
      </div>

      {/* Suggested Rewrite with diff highlighting */}
      <div className="bg-emerald-950/20 border border-emerald-900/40 p-5 rounded-2xl flex flex-col gap-3 h-full">
        <h4 className="flex items-center gap-2 font-bold text-emerald-400 text-sm tracking-tight">
          <CheckCircle className="w-4 h-4" /> Suggested Rewrite (Balanced)
        </h4>
        <div className="text-emerald-100/90 text-sm leading-relaxed whitespace-pre-wrap">
          {diffParts.map((part, index) => {
            if (part.removed) return null; // Only show added or unchanged
            if (part.added) {
              return <span key={index} className="bg-emerald-500/30 text-emerald-200 rounded px-1 font-medium">{part.value}</span>;
            }
            return <span key={index} className="text-neutral-400">{part.value}</span>;
          })}
        </div>
      </div>
    </div>
  );
};

export default function ContractLens() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [analysisStage, setAnalysisStage] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expandedClause, setExpandedClause] = useState<number | null>(null);
  const [isGoogleApiLoaded, setIsGoogleApiLoaded] = useState(false);
  const [isDropboxLoaded, setIsDropboxLoaded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [showSplash, setShowSplash] = useState(true);
  const [runTour, setRunTour] = useState(false);

  const handleSplashComplete = () => {
    setShowSplash(false);
    // Trigger tour immediately after splash finishes
    setRunTour(true);
  };

  const handleJoyrideCallback = (data: any) => {
    const { status } = data;
    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED];
    if (finishedStatuses.includes(status)) {
      setRunTour(false);
    }
  };

  const steps: Step[] = [
    {
      target: '.tour-logo',
      content: 'Welcome to ContractLens! This tool helps SMEs quickly identify hidden risks in legal contracts.',
    },
    {
      target: '.tour-upload',
      content: 'Drag and drop your contract here. We support PDF, Word, Image, plain text, and CSV files.',
    },
    {
      target: '.tour-import',
      content: 'Or directly import an existing file from Google Drive or Dropbox.',
    }
  ];

  // Load external scripts
  useEffect(() => {
    // Load Dropbox
    if (process.env.NEXT_PUBLIC_DROPBOX_APP_KEY && !document.getElementById('dropboxjs')) {
      const script = document.createElement('script');
      script.src = 'https://www.dropbox.com/static/api/2/dropins.js';
      script.id = 'dropboxjs';
      script.setAttribute('data-app-key', process.env.NEXT_PUBLIC_DROPBOX_APP_KEY);
      script.onload = () => setIsDropboxLoaded(true);
      document.body.appendChild(script);
    } else if (window.Dropbox) {
      setTimeout(() => setIsDropboxLoaded(true), 0);
    }

    // Load Google Drive APIs (gapi and GIS)
    if (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID && process.env.NEXT_PUBLIC_GOOGLE_API_KEY) {
      const loadGapi = () => {
        if (window.gapi) {
          window.gapi.load('picker', { callback: () => setIsGoogleApiLoaded(true) });
        }
      };

      if (!document.getElementById('gapi-script')) {
        const script = document.createElement('script');
        script.src = 'https://apis.google.com/js/api.js';
        script.id = 'gapi-script';
        script.onload = loadGapi;
        document.body.appendChild(script);
      } else {
        loadGapi();
      }

      if (!document.getElementById('gis-script')) {
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.id = 'gis-script';
        document.body.appendChild(script);
      }
    }
  }, []);

  const handleDriveImport = () => {
    if (!window.google || !window.gapi) {
      setError("Google Drive integration is not fully loaded or configured.");
      return;
    }

    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      scope: 'https://www.googleapis.com/auth/drive.readonly',
      callback: async (response: any) => {
        if (response.error !== undefined) {
          setError(response.error);
          return;
        }

        const view = new window.gapi.picker.DocsView();
        view.setMimeTypes('text/plain,text/markdown,text/csv,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/pdf,image/jpeg,image/png,image/webp');
        
        const picker = new window.gapi.picker.PickerBuilder()
            .addView(view)
            .setOAuthToken(response.access_token)
            .setDeveloperKey(process.env.NEXT_PUBLIC_GOOGLE_API_KEY)
            .setCallback(async (data: any) => {
              if (data.action === window.gapi.picker.Action.PICKED) {
                const doc = data.docs[0];
                const fileId = doc.id;
                
                try {
                  setAnalysisStage("Securely downloading file from Google Drive...");
                  setError(null);
                  
                  // Fetch the file directly from Google Drive API
                  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
                    headers: {
                      Authorization: `Bearer ${response.access_token}`
                    }
                  });
                  
                  if (!res.ok) throw new Error("Failed to download file from Google Drive");
                  
                  const blob = await res.blob();
                  const file = new File([blob], doc.name, { type: blob.type || doc.mimeType });
                  handleFileSelection(file);
                } catch (err: any) {
                  setError("Could not download the file from Google Drive. Ensure you have the permissions.");
                  setAnalysisStage(null);
                }
              }
            })
            .build();
        picker.setVisible(true);
      },
    });

    tokenClient.requestAccessToken({ prompt: 'consent' });
  };

  const handleDropboxImport = () => {
    if (!window.Dropbox) {
      setError("Dropbox integration is not fully loaded or configured.");
      return;
    }

    window.Dropbox.choose({
      success: async function(files: any[]) {
        if (files && files.length > 0) {
          const file = files[0];
          try {
            setAnalysisStage("Securely downloading file from Dropbox...");
            setError(null);
            
            const res = await fetch('/api/fetch-url', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ url: file.link })
            });
            
            if (!res.ok) throw new Error("Failed to download file from Dropbox");
            
            const data = await res.json();
            if (data.error) throw new Error(data.error);
            
            const byteCharacters = atob(data.base64);
            const byteNumbers = new Array(byteCharacters.length);
            for (let i = 0; i < byteCharacters.length; i++) {
              byteNumbers[i] = byteCharacters.charCodeAt(i);
            }
            const byteArray = new Uint8Array(byteNumbers);
            const blob = new Blob([byteArray], { type: data.contentType });
            const reconstructedFile = new File([blob], file.name, { type: data.contentType || 'application/octet-stream' });
            
            handleFileSelection(reconstructedFile);
          } catch (err: any) {
            setError(err?.message || "Could not read file from Dropbox. Ensure the file is supported.");
            setAnalysisStage(null);
          }
        }
      },
      linkType: "direct",
      multiselect: false,
      extensions: ['.txt', '.md', '.csv', '.pdf', '.jpg', '.jpeg', '.png', '.webp', '.doc', '.docx'],
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelection(droppedFile);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = reader.result as string;
        // The result includes the data URI scheme ("data:image/jpeg;base64,..."). 
        // We only want the base64 data itself.
        const base64Data = base64String.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFileSelection = async (selectedFile: File) => {
    setFile(selectedFile);
    setError(null);
    setResult(null);

    setAnalysisStage("Reading file...");
    
    try {
      if (selectedFile.type.startsWith("image/") || selectedFile.type === "application/pdf") {
         const base64Data = await fileToBase64(selectedFile);
         analyzeContractFile(base64Data, selectedFile.type);
      } else if (selectedFile.name.endsWith('.docx') || selectedFile.name.endsWith('.doc') || selectedFile.type.includes('wordprocessingml') || selectedFile.type.includes('msword')) {
        const formData = new FormData();
        formData.append('file', selectedFile);
        const text = await extractWordText(formData);
        analyzeContractText(text);
      } else {
        // Fallback for text/markdown/csv and attempting to read unknown as text
        const text = await selectedFile.text();
        analyzeContractText(text);
      }
    } catch (err: any) {
      setError(err?.message || "Could not read the file. It may be corrupt or unsupported.");
      setAnalysisStage(null);
    }
  };

  const startAnalysisTimers = () => {
    setAnalysisStage("Parsing document structure...");
    const t1 = setTimeout(() => setAnalysisStage("Identifying high-risk clauses..."), 2000);
    const t2 = setTimeout(() => setAnalysisStage("Evaluating severity & legal implications..."), 4500);
    const t3 = setTimeout(() => setAnalysisStage("Drafting balanced rewrites..."), 7500);
    return [t1, t2, t3];
  };

  const analyzeContractText = async (text: string) => {
    if (!text.trim()) {
      setError("The file appears to be empty.");
      setAnalysisStage(null);
      return;
    }
    const timers = startAnalysisTimers();
    try {
      const content = `Contract Text:\n${text.substring(0, 30000)}`;
      await runGeminiAnalysis(content);
    } finally {
      timers.forEach(clearTimeout);
      setAnalysisStage(null);
    }
  };
  
  const analyzeContractFile = async (base64Data: string, mimeType: string) => {
    const timers = startAnalysisTimers();
    try {
      const content = {
        inlineData: {
          data: base64Data,
          mimeType: mimeType
        }
      };
      // We pass it as an array to match the content type expected for multimodal
      await runGeminiAnalysis([content as any]);
    } finally {
      timers.forEach(clearTimeout);
      setAnalysisStage(null);
    }
  };

  const runGeminiAnalysis = async (contentPayload: any) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY! });
      const systemPrompt = `You are an expert contract lawyer and General Counsel for small-to-medium enterprises (SMEs). 
        Your task is to analyze the provided legal contract and identify risky, one-sided, or ambiguous clauses that could harm an SME.
        
        Focus heavily on these key legal vectors:
        1. Indemnification (Are they too broad? Is there no cap? Are we indemnifying them for their own negligence?)
        2. Limitation of Liability (Are our damages capped but theirs are not? Are limits too low/high?)
        3. Intellectual Property (Are we unintentionally assigning away background IP? Is the license too broad?)
        4. Termination (Are there sneaky auto-renewals? Lack of termination for convenience? Onerous post-termination obligations?)
        5. Payment Terms & Penalties (Are they unusually long or penalizing?)
        
        Provide an overall risk score from 0 to 100 (100 = extremely risky). 
        Summarize the overall risk. 
        
        For each risky clause you find:
        - Extract the exact original text.
        - Categorize severity as High, Medium, or Low.
        - Explain the risk in plain English so a non-lawyer founder can understand quickly.
        - Provide a highly specific, legally sound suggested rewrite that is balanced, fair, and protects the SME without overreaching. Ensure the rewrite uses standard legal phrasing (e.g., "mutually indemnify", "caps on liability", etc.).`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: Array.isArray(contentPayload) ? [systemPrompt, ...contentPayload] : [systemPrompt, contentPayload],
        config: {
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              riskScore: {
                type: Type.NUMBER,
                description: "Overall risk score from 0 (completely safe) to 100 (extremely risky)."
              },
              summary: {
                type: Type.STRING,
                description: "A short, plain-English summary of the contract's overall risk."
              },
              clauses: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    originalText: {
                      type: Type.STRING,
                      description: "The exact quote of the flagged clause from the contract."
                    },
                    severity: {
                      type: Type.STRING,
                      description: "The severity of the risk: 'High', 'Medium', or 'Low'."
                    },
                    explanation: {
                      type: Type.STRING,
                      description: "A plain-English explanation of why this clause is risky."
                    },
                    suggestedRewrite: {
                      type: Type.STRING,
                      description: "A safer, more balanced suggested rewrite for this clause."
                    }
                  },
                  required: ["originalText", "severity", "explanation", "suggestedRewrite"]
                }
              }
            },
            required: ["riskScore", "summary", "clauses"]
          }
        }
      });

      const jsonStr = response.text?.trim() || "";
      const parsedResult = JSON.parse(jsonStr) as AnalysisResult;
      setResult(parsedResult);
    } catch (err: unknown) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Failed to analyze the contract. Please try again.");
    }
  };

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'High': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'Medium': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Low': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default: return 'bg-neutral-800 text-neutral-300 border-neutral-700';
    }
  };

  const getRiskScoreColor = (score: number) => {
    if (score < 30) return 'text-emerald-400';
    if (score < 70) return 'text-amber-400';
    return 'text-red-500';
  };

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-50 selection:bg-indigo-500/30">
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>
      <Joyride
        onEvent={handleJoyrideCallback}
        steps={steps}
        run={runTour}
        continuous
        options={{
          primaryColor: '#6366f1',
          backgroundColor: '#171717',
          textColor: '#f5f5f5',
          arrowColor: '#171717',
          overlayColor: 'rgba(0, 0, 0, 0.70)'
        }}
        styles={{
          buttonClose: { display: 'none' },
          tooltip: {
            borderRadius: '12px',
            border: '1px solid #262626',
          }
        }}
      />
      {/* Navbar overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent h-96 pointer-events-none"></div>

      {/* Navbar */}
      <nav className="border-b bg-neutral-950/80 backdrop-blur-xl border-neutral-800/80 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3 tour-logo">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-dashed border-indigo-500/30 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-1 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl rotate-6 shadow-lg opacity-90 animate-pulse border border-indigo-400/20" />
            <div className="absolute inset-1 bg-neutral-900 rounded-xl -rotate-3 border border-indigo-500/50 flex items-center justify-center">
               <ShieldAlert className="w-4 h-4 text-indigo-400" />
               <Search className="w-2.5 h-2.5 text-purple-400 absolute ml-2 mt-2 opacity-80" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-black text-xl tracking-tighter text-white leading-none flex items-center gap-1">Contract<Sparkles className="w-4 h-4 text-purple-400" />Lens</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
           onClick={() => { setRunTour(true); localStorage.removeItem('hasSeenTour'); }} 
           className="text-xs font-semibold text-neutral-400 hover:text-white transition-colors">
            Replay Tour
          </button>
          <div className="text-sm font-medium text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20">For SMEs & Founders</div>
        </div>
      </nav>

      <main className="relative max-w-6xl mx-auto px-6 py-16">
        <AnimatePresence mode="wait">
          {!result && !analysisStage ? (
            <motion.div 
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center max-w-2xl mx-auto mt-12"
            >
              <h1 className="text-5xl font-black tracking-tighter text-white mb-6 leading-tight">
                Instantly identify hidden <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">contract risks</span>
              </h1>
              <p className="text-lg text-neutral-400 mb-12 leading-relaxed">
                As an SME or founder, you don&apos;t always have a legal team on speed dial. 
                Upload any legal document and get an instant, expert-level risk report with practical rewrites to protect your business.
              </p>

              <div 
                className={"tour-upload relative overflow-hidden border-2 border-dashed rounded-3xl p-14 transition-all duration-300 ease-out backdrop-blur-sm " + (
                  isDragging ? 'border-indigo-500 bg-indigo-500/10 scale-[1.02]' : 'border-neutral-800 bg-neutral-900/50 hover:border-neutral-700 hover:bg-neutral-900/80'
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                {/* Glow behind dropzone */}
                <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none"></div>

                <input 
                  type="file" 
                  className="hidden" 
                  ref={fileInputRef}
                  accept=".txt,.md,.csv,.pdf,image/*,.doc,.docx" 
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFileSelection(f);
                  }}
                />
                
                <div className="relative flex flex-col items-center justify-center gap-4 z-10">
                  <div className="w-20 h-20 bg-neutral-900 border border-neutral-800 shadow-xl rounded-full flex items-center justify-center text-indigo-400 mb-4">
                    <UploadCloud className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white tracking-tight">Drag & drop your contract</h3>
                  <p className="text-neutral-500 text-sm font-medium">Supports PDF, Image, Word & Text formats</p>
                  
                  <div className="flex flex-col w-full max-w-[320px] mt-6 gap-5">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full px-6 py-3.5 bg-white text-neutral-950 rounded-xl font-bold hover:bg-neutral-200 transition-colors inline-flex items-center justify-center gap-2 shadow-lg shadow-white/5"
                    >
                      <UploadCloud className="w-5 h-5" /> Browse Files
                    </button>
                    
                    <div className="flex items-center gap-4 w-full">
                      <div className="h-px bg-neutral-800 flex-1"></div>
                      <span className="text-neutral-500 text-xs font-bold uppercase tracking-widest">Import From</span>
                      <div className="h-px bg-neutral-800 flex-1"></div>
                    </div>

                    <div className="tour-import grid grid-cols-2 gap-3">
                      <button 
                        onClick={handleDriveImport}
                        className="w-full px-4 py-3 bg-neutral-900 border border-neutral-800 text-neutral-300 rounded-xl font-semibold hover:bg-neutral-800 transition-colors inline-flex items-center justify-center gap-2"
                      >
                        <HardDrive className="w-4 h-4 text-[#4285F4]" /> Drive
                      </button>
                      <button 
                        onClick={handleDropboxImport}
                        className="w-full px-4 py-3 bg-neutral-900 border border-neutral-800 text-neutral-300 rounded-xl font-semibold hover:bg-neutral-800 transition-colors inline-flex items-center justify-center gap-2"
                      >
                        <Box className="w-4 h-4 text-[#0061FE]" /> Dropbox
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center justify-center gap-3"
                >
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <p className="font-medium">{error}</p>
                </motion.div>
              )}
            </motion.div>
          ) : analysisStage ? (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="flex flex-col items-center justify-center py-32"
            >
              <div className="relative flex items-center justify-center mb-12">
                {/* Decorative rotating orbits */}
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                  className="absolute w-40 h-40 rounded-full border-t-2 border-r-2 border-indigo-500/30"
                ></motion.div>
                <motion.div 
                  animate={{ rotate: -360 }} 
                  transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                  className="absolute w-32 h-32 rounded-full border-b-2 border-l-2 border-purple-500/30"
                ></motion.div>

                {/* Center glowing orb */}
                <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-xl animate-pulse"></div>
                <div className="relative w-20 h-20 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center shadow-2xl z-10">
                  <Sparkles className="w-8 h-8 text-indigo-400" />
                </div>
              </div>

              <div className="h-8 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.h2 
                    key={analysisStage}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ ease: "easeInOut" }}
                    className="text-2xl font-bold text-white tracking-tight text-center"
                  >
                    {analysisStage}
                  </motion.h2>
                </AnimatePresence>
              </div>

              <div className="w-64 h-1.5 bg-neutral-900 rounded-full mt-8 overflow-hidden border border-neutral-800">
                <motion.div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                  initial={{ width: "20%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 10, ease: "linear" }}
                ></motion.div>
              </div>
            </motion.div>
          ) : result ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Sidebar Summary */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <div className="bg-neutral-900/60 backdrop-blur-sm rounded-3xl border border-neutral-800 p-8 shadow-2xl">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-bold text-neutral-400 uppercase tracking-widest text-xs">Risk Score</h3>
                    <div className="w-10 h-10 bg-neutral-800/50 rounded-full flex items-center justify-center border border-neutral-700/50">
                      <FileText className="w-4 h-4 text-neutral-400" />
                    </div>
                  </div>
                  
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className={"text-7xl font-black tracking-tighter " + getRiskScoreColor(result.riskScore)}>
                      {result.riskScore}
                    </span>
                    <span className="text-2xl font-medium text-neutral-600">/ 100</span>
                  </div>
                  
                  <div className="h-2.5 w-full bg-neutral-800 rounded-full overflow-hidden mb-8">
                    <div 
                      className={"h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(0,0,0,0.5)] " + (result.riskScore < 30 ? 'bg-emerald-400 shadow-emerald-400/50' : result.riskScore < 70 ? 'bg-amber-400 shadow-amber-400/50' : 'bg-red-500 shadow-red-500/50')}
                      style={{ width: result.riskScore + '%', transitionDelay: '0.5s' }}
                    ></div>
                  </div>

                  <p className="text-neutral-300 leading-relaxed text-sm">
                    {result.summary}
                  </p>
                </div>

                <button 
                  onClick={() => {
                    setResult(null);
                    setFile(null);
                  }}
                  className="w-full py-4 bg-neutral-900 border border-neutral-800 text-white rounded-2xl font-semibold hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl group"
                >
                  <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" /> Analyze Another
                </button>
              </div>

              {/* Clauses List */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <div className="flex items-center justify-between mb-4 px-2">
                  <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-indigo-500 rounded-full"></div>
                    Flagged Clauses ({result.clauses.length})
                  </h2>
                </div>

                <div className="flex flex-col gap-5">
                  {result.clauses.map((clause, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-neutral-900/60 backdrop-blur-sm rounded-3xl border border-neutral-800 overflow-hidden shadow-xl"
                    >
                      {/* Header */}
                      <button 
                        onClick={() => setExpandedClause(expandedClause === idx ? null : idx)}
                        className="w-full px-6 py-6 flex items-start sm:items-center justify-between gap-6 text-left hover:bg-neutral-800/30 transition-colors"
                      >
                        <div className="flex items-start sm:items-center gap-5 flex-col sm:flex-row flex-1">
                          <span className={"shrink-0 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border " + getSeverityStyle(clause.severity)}>
                            {clause.severity} Risk
                          </span>
                          <span className="font-medium text-neutral-200 line-clamp-2 leading-relaxed">
                            &quot;{clause.originalText}&quot;
                          </span>
                        </div>
                        <div className="shrink-0 w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400">
                          {expandedClause === idx ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </div>
                      </button>

                      {/* Expanded Content */}
                      <AnimatePresence>
                        {expandedClause === idx && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-neutral-950/50 border-t border-neutral-800/80"
                          >
                            <div className="p-8 flex flex-col gap-8">
                              {/* Explanation */}
                              <div>
                                <h4 className="flex items-center gap-2 font-bold tracking-tight text-white mb-3">
                                  <Info className="w-5 h-5 text-indigo-400" /> Wait, what does this mean?
                                </h4>
                                <p className="text-neutral-400 leading-relaxed text-sm bg-neutral-900/50 p-5 rounded-2xl border border-neutral-800">
                                  {clause.explanation}
                                </p>
                              </div>

                              {/* Diff Comparison */}
                              <DiffViewer oldText={clause.originalText} newText={clause.suggestedRewrite} />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}

                  {result.clauses.length === 0 && (
                    <div className="bg-neutral-900/60 backdrop-blur-sm rounded-3xl border border-neutral-800 p-16 text-center flex flex-col items-center">
                      <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6 border border-emerald-500/20">
                        <FileCheck className="w-10 h-10 text-emerald-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3">No High Risks Found</h3>
                      <p className="text-neutral-400 max-w-sm">This contract looks quite safe for an SME based on our comprehensive analysis.</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>
    </div>
  );
}
