import React, { useState, useEffect, useRef } from 'react';
import { 
  ActivityType, 
  ArtStyle, 
  DetailLevel, 
  GeneratorFormState, 
  CreationMode, 
  PageSize, 
  BorderStyle,
  GeneratedImage,
  Ethnicity,
  Mood
} from './types';
import { 
  ACTIVITY_OPTIONS, 
  STYLE_OPTIONS, 
  DETAIL_OPTIONS, 
  SIZE_OPTIONS, 
  MODE_OPTIONS, 
  BORDER_OPTIONS,
  MOOD_OPTIONS,
  ETHNICITY_OPTIONS,
  ACTIVITY_TEMPLATES
} from './constants';
import { generateImage } from './services/geminiService';
import ComplexityChart from './components/ComplexityChart';

// --- Icons ---
const SparklesIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
  </svg>
);

const PrinterIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H3.375zM21 21v-6" />
  </svg>
);

const ZoomInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
  </svg>
);

const ZoomOutIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM7.5 10.5h6" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M12 12.75l-3-3m0 0l-3 3m3-3v7.5" />
    </svg>
)

const ExpandIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
    </svg>
)

const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);

const DiceIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75v-4.5m0 4.5h4.5m-4.5 0l6-6m-9.75 9.75v4.5m0-4.5H5.25m4.5 0l-6 6m14.25-9.75L9 19.5" />
  </svg>
)

const ListIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
)

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
)

const StepIcon1 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)

const StepIcon2 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
  </svg>
)

const StepIcon3 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H3.375zM21 21v-6" />
  </svg>
)

// --- Components ---

interface ImageModalProps {
  imageUrl: string;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ imageUrl, onClose }) => {
  const [scale, setScale] = useState(1);
  
  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScale(prev => Math.min(prev + 0.5, 4));
  };
  
  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScale(prev => Math.max(prev - 0.5, 0.5));
  };

  const handleDownload = (e: React.MouseEvent) => {
      e.stopPropagation();
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `activity-page-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  }

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose}
    >
      <div className="absolute top-4 right-4 z-[100] flex gap-2">
         <button 
          onClick={handleDownload}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-colors"
          title="Download"
        >
          <DownloadIcon />
        </button>
        <button 
          onClick={onClose}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-colors"
          title="Close"
        >
          <CloseIcon />
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[100] flex gap-4 bg-gray-900/80 p-2 rounded-full backdrop-blur-md border border-white/10">
        <button 
          onClick={handleZoomOut}
          className="p-2 hover:text-brand-300 text-white transition-colors disabled:opacity-50"
          disabled={scale <= 0.5}
        >
          <ZoomOutIcon />
        </button>
        <span className="text-white font-mono min-w-[3rem] text-center my-auto">{Math.round(scale * 100)}%</span>
        <button 
          onClick={handleZoomIn}
          className="p-2 hover:text-brand-300 text-white transition-colors disabled:opacity-50"
          disabled={scale >= 4}
        >
          <ZoomInIcon />
        </button>
      </div>

      <div 
        className="relative w-full h-full overflow-auto flex items-center justify-center p-4 cursor-grab active:cursor-grabbing"
        onClick={(e) => e.stopPropagation()}
      >
        <img 
          src={imageUrl} 
          alt="Enlarged view" 
          className="max-w-none transition-transform duration-200 ease-out origin-center shadow-2xl"
          style={{ 
            transform: `scale(${scale})`,
            maxHeight: scale === 1 ? '90vh' : 'none',
            maxWidth: scale === 1 ? '90vw' : 'none'
          }}
        />
      </div>
    </div>
  );
};

interface TemplateModalProps {
  activityType: ActivityType;
  onSelect: (template: string) => void;
  onClose: () => void;
}

const TemplateModal: React.FC<TemplateModalProps> = ({ activityType, onSelect, onClose }) => {
  const templates = ACTIVITY_TEMPLATES[activityType] || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fadeIn" onClick={e => e.stopPropagation()}>
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <SparklesIcon className="text-brand-500"/>
            Popular {activityType} Ideas
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition-colors"><CloseIcon /></button>
        </div>
        <div className="p-2 max-h-[60vh] overflow-y-auto">
          {templates.length > 0 ? (
             <div className="grid gap-2">
               {templates.map((t, i) => (
                 <button 
                  key={i}
                  onClick={() => { onSelect(t); onClose(); }}
                  className="text-left px-4 py-3 rounded-xl hover:bg-brand-50 hover:text-brand-700 transition-colors border border-transparent hover:border-brand-100 text-sm font-medium text-gray-700"
                 >
                   {t}
                 </button>
               ))}
             </div>
          ) : (
            <div className="p-8 text-center text-gray-500">No templates found for this activity type.</div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- View Components ---

interface LandingPageProps {
    onStartCreating: () => void;
    onSelectActivity: (type: ActivityType) => void;
}

const LandingPage = ({ onStartCreating, onSelectActivity }: LandingPageProps) => (
  <div className="animate-fadeIn">
    {/* --- Hero Section --- */}
    <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-white via-purple-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-sm font-medium mb-6 border border-brand-100">
            <SparklesIcon className="w-4 h-4" />
            <span>AI-Powered Activity Generator</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6">
            Make <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-purple-600 to-indigo-600">Printable Fun</span> <br className="hidden md:block" /> in Seconds.
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Generate custom coloring pages, mazes, puzzles, and more with the power of AI. Perfect for parents, teachers, and creative minds.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={onStartCreating}
              className="px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-full font-bold text-lg shadow-xl shadow-brand-200 hover:shadow-2xl hover:shadow-brand-300 transition-all transform hover:-translate-y-1"
            >
              Create Now - It's Free
            </button>
            <button 
              onClick={() => {
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 rounded-full font-bold text-lg transition-all"
            >
              See How It Works
            </button>
          </div>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-200/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl" />
        </div>
      </section>

      {/* --- How It Works (Redesigned) --- */}
      <section id="how-it-works" className="py-24 bg-brand-950 text-white relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-brand-950 to-purple-950"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
             <div className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-brand-200 text-sm font-semibold mb-4 border border-white/10">Simple Process</div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">How It Works</h2>
            <p className="mt-4 text-brand-100/80 text-lg max-w-2xl mx-auto">Three simple steps to go from idea to printed page.</p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 border-t-2 border-dashed border-white/20 -translate-y-1/2 z-0"></div>

            {[
              { 
                step: "01", 
                title: "Choose Activity", 
                desc: "Select from 9 different activity types like mazes, word searches, or coloring pages.",
                icon: <StepIcon1 />
              },
              { 
                step: "02", 
                title: "Describe It", 
                desc: "Tell our AI exactly what theme you want. 'Space cats' or 'Underwater tea party'?",
                icon: <StepIcon2 />
              },
              { 
                step: "03", 
                title: "Print & Enjoy", 
                desc: "Download your high-quality PDF ready page instantly. No sign-up required.",
                icon: <StepIcon3 />
              }
            ].map((item, idx) => (
              <div key={idx} className="group relative z-10">
                 <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 shadow-xl shadow-black/20">
                    <div className="w-16 h-16 rounded-full bg-brand-500/20 flex items-center justify-center mb-6 text-brand-300 group-hover:scale-110 transition-transform duration-300 border border-brand-500/30">
                        {item.icon}
                    </div>
                    <div className="text-5xl font-black text-white/5 absolute top-4 right-4 select-none">{item.step}</div>
                    <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{item.desc}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Features Grid --- */}
      <section id="features" className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Everything You Can Create</h2>
            <p className="mt-4 text-lg text-gray-500">From classic coloring to brain-teasing puzzles, all in one place. Click to start!</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {[
              { title: ActivityType.Coloring, desc: "Beautiful line art ready to color", icon: "🎨" },
              { title: ActivityType.Maze, desc: "Challenging puzzles with themed designs", icon: "🌀" },
              { title: ActivityType.WordSearch, desc: "Custom word grids with your topics", icon: "🔍" },
              { title: ActivityType.DotToDot, desc: "Connect the dots to reveal surprises", icon: "⚫" },
              { title: ActivityType.SpotDifference, desc: "Find hidden changes between images", icon: "👀" },
              { title: ActivityType.Crossword, desc: "Custom vocabulary puzzles", icon: "📝" },
              { title: ActivityType.Tracing, desc: "Practice letters, numbers, and shapes", icon: "✍️" },
              { title: ActivityType.Sudoku, desc: "Number puzzles for all ages", icon: "🔢" },
              { title: ActivityType.HiddenPictures, desc: "Seek and find adventures", icon: "🕵️" }
            ].map((feature, idx) => (
              <button 
                key={idx} 
                onClick={() => onSelectActivity(feature.title)}
                className="group p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl hover:shadow-brand-100/50 border border-gray-100 hover:border-brand-100 transition-all duration-300 text-left"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
  </div>
);

const StudioPage = ({ 
  formState, 
  handleInputChange, 
  handleGenerate, 
  loading, 
  error, 
  generatedImages, 
  setGeneratedImages,
  setSelectedImage,
  onBack
}: any) => {

  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  // Auto-expand advanced options for visual heavy activities
  useEffect(() => {
    const visualActivities = [
        ActivityType.Coloring, 
        ActivityType.HiddenPictures, 
        ActivityType.SpotDifference,
        ActivityType.Maze,
        ActivityType.DotToDot
    ];
    if (visualActivities.includes(formState.activityType)) {
        setIsAdvancedOpen(true);
    } else {
        setIsAdvancedOpen(false);
    }
  }, [formState.activityType]);

  const handleRandomTemplate = () => {
    const templates = ACTIVITY_TEMPLATES[formState.activityType as ActivityType];
    if (templates && templates.length > 0) {
        const random = templates[Math.floor(Math.random() * templates.length)];
        handleInputChange('theme', random);
    }
  };

  return (
      <section className="py-12 bg-gray-50 min-h-[calc(100vh-64px)] animate-fadeIn">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div className="flex items-center gap-4">
                <button 
                  onClick={onBack}
                  className="p-2 rounded-full hover:bg-white hover:shadow-sm text-gray-500 transition-all"
                  title="Back to Home"
                >
                  <ArrowLeftIcon />
                </button>
                <div>
                   <h2 className="text-3xl font-bold text-gray-900">Studio Workspace</h2>
                   <p className="text-gray-500 text-sm mt-1">Design and generate your activity pages</p>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Form */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                <div className="p-1 bg-gradient-to-r from-brand-400 to-purple-500"></div>
                <div className="p-6 space-y-8">
                  
                  {/* Mode Selection */}
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                       1. Creation Mode
                    </label>
                    <div className="grid grid-cols-1 gap-3">
                      {MODE_OPTIONS.map((mode) => (
                        <label 
                          key={mode} 
                          className={`
                            relative flex items-center p-4 cursor-pointer rounded-xl border-2 transition-all duration-200
                            ${formState.creationMode === mode 
                              ? 'border-brand-500 bg-brand-50/50' 
                              : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                            }
                          `}
                        >
                          <div className={`
                             w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3
                             ${formState.creationMode === mode ? 'border-brand-500' : 'border-gray-300'}
                          `}>
                             {formState.creationMode === mode && <div className="w-2.5 h-2.5 rounded-full bg-brand-500" />}
                          </div>
                          <input
                            type="radio"
                            name="creationMode"
                            className="sr-only"
                            checked={formState.creationMode === mode}
                            onChange={() => handleInputChange('creationMode', mode)}
                          />
                          <span className={`font-medium ${formState.creationMode === mode ? 'text-brand-900' : 'text-gray-700'}`}>{mode}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Quantity Slider (Batch Only) */}
                  {formState.creationMode === CreationMode.Batch && (
                    <div className="space-y-3 p-5 bg-gray-50 rounded-xl border border-gray-200 animate-fadeIn">
                      <div className="flex justify-between items-center">
                          <label className="text-sm font-semibold text-gray-900">
                          Quantity: <span className="text-brand-600 font-bold text-lg ml-1">{formState.quantity}</span> pages
                          </label>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="10"
                        value={formState.quantity}
                        onChange={(e) => handleInputChange('quantity', parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
                      />
                      <div className="flex justify-between text-xs font-medium text-gray-400 mt-1">
                        <span>2</span>
                        <span>10</span>
                      </div>
                    </div>
                  )}

                  {/* Activity Type */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      2. Activity Type
                    </label>
                    <div className="relative">
                      <select
                        value={formState.activityType}
                        onChange={(e) => handleInputChange('activityType', e.target.value)}
                        className="w-full rounded-xl border-gray-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 py-3 pl-4 pr-10 text-gray-700 bg-gray-50/50 hover:bg-white transition-colors cursor-pointer appearance-none"
                      >
                        {ACTIVITY_OPTIONS.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                       <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>

                  {/* Theme Input */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                        3. Describe Your Theme
                        </label>
                        <div className="flex gap-2">
                             <button 
                                onClick={() => setShowTemplateModal(true)}
                                className="text-xs flex items-center gap-1 text-brand-600 hover:text-brand-800 hover:bg-brand-50 px-2 py-1 rounded transition-colors"
                                title="Browse Templates"
                             >
                                <ListIcon /> Browse
                             </button>
                             <button 
                                onClick={handleRandomTemplate}
                                className="text-xs flex items-center gap-1 text-purple-600 hover:text-purple-800 hover:bg-purple-50 px-2 py-1 rounded transition-colors"
                                title="I'm Feeling Lucky"
                             >
                                <DiceIcon /> Lucky
                             </button>
                        </div>
                    </div>
                    <textarea
                      value={formState.theme}
                      onChange={(e) => handleInputChange('theme', e.target.value)}
                      placeholder="E.g., A friendly dragon with butterfly wings in a magical forest..."
                      rows={3}
                      className="w-full rounded-xl border-gray-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 p-4 text-gray-700 bg-gray-50/50 hover:bg-white transition-colors resize-none"
                    />
                  </div>

                  {/* Style & Size Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Art Style</label>
                      <select
                        value={formState.artStyle}
                        onChange={(e) => handleInputChange('artStyle', e.target.value)}
                        className="w-full rounded-lg border-gray-200 text-sm py-2.5 focus:ring-brand-500 focus:border-brand-500 bg-gray-50/50"
                      >
                        {STYLE_OPTIONS.map(style => (
                          <option key={style} value={style}>{style}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Page Size</label>
                       <select
                          value={formState.pageSize}
                          onChange={(e) => handleInputChange('pageSize', e.target.value)}
                          className="w-full rounded-lg border-gray-200 text-sm py-2.5 focus:ring-brand-500 focus:border-brand-500 bg-gray-50/50"
                        >
                          {SIZE_OPTIONS.map(size => (
                            <option key={size} value={size}>{size}</option>
                          ))}
                        </select>
                    </div>
                  </div>
                  
                   <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Detail Level</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {DETAIL_OPTIONS.map((level) => (
                        <label 
                          key={level} 
                          className={`
                            flex flex-col items-center justify-center p-3 cursor-pointer rounded-xl border text-center text-xs transition-all h-full
                            ${formState.detailLevel === level 
                              ? 'border-brand-500 bg-brand-50 text-brand-700 font-bold shadow-sm' 
                              : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                            }
                          `}
                        >
                          <input
                            type="radio"
                            name="detailLevel"
                            className="sr-only"
                            checked={formState.detailLevel === level}
                            onChange={() => handleInputChange('detailLevel', level)}
                          />
                           <span className="mb-0.5">{level.split('(')[0]}</span>
                           <span className="opacity-60 text-[10px] font-normal leading-tight">{level.split('(')[1]?.replace(')', '')}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                   {/* Answer Key Toggle */}
                   <div className="pt-2">
                      <label 
                        className={`
                          flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all
                          ${formState.includeAnswerKey 
                            ? 'border-brand-500 bg-brand-50' 
                            : 'border-gray-200 bg-white hover:border-gray-300'
                          }
                        `}
                      >
                         <div className={`
                            w-6 h-6 rounded-md flex items-center justify-center border-2 transition-colors
                            ${formState.includeAnswerKey ? 'bg-brand-500 border-brand-500 text-white' : 'border-gray-300 bg-white'}
                         `}>
                            {formState.includeAnswerKey && <CheckIcon />}
                         </div>
                         <input 
                           type="checkbox" 
                           className="sr-only"
                           checked={formState.includeAnswerKey}
                           onChange={(e) => handleInputChange('includeAnswerKey', e.target.checked)}
                         />
                         <div className="flex-1">
                            <span className="block font-bold text-gray-900 text-sm">Include Answer Key</span>
                            <span className="block text-xs text-gray-500">Generate a solution key alongside the activity (best for mazes/puzzles)</span>
                         </div>
                      </label>
                   </div>


                  {/* Optional Settings - Custom Collapsible */}
                  <div className="pt-4 border-t border-gray-100">
                      <div className="group">
                          <button 
                            type="button"
                            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
                            className="w-full flex cursor-pointer items-center justify-between text-sm font-medium text-gray-500 hover:text-brand-600 transition-colors"
                          >
                              <span>Advanced Options (Border, Mood, Ethnicity)</span>
                              <span className={`transition-transform duration-200 ${isAdvancedOpen ? 'rotate-180' : ''}`}>
                                  <svg fill="none" height="20" width="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"></path></svg>
                              </span>
                          </button>
                          
                          {isAdvancedOpen && (
                              <div className="mt-6 grid grid-cols-1 gap-5 animate-fadeIn bg-gray-50 p-4 rounded-xl">
                                   <div className="space-y-2">
                                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Border Style</label>
                                      <select
                                        value={formState.borderStyle}
                                        onChange={(e) => handleInputChange('borderStyle', e.target.value)}
                                        className="w-full rounded-lg border-gray-200 text-sm"
                                      >
                                        {BORDER_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                      </select>
                                  </div>
                                  <div className="space-y-2">
                                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Mood</label>
                                      <select
                                        value={formState.mood}
                                        onChange={(e) => handleInputChange('mood', e.target.value)}
                                        className="w-full rounded-lg border-gray-200 text-sm"
                                      >
                                        {MOOD_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                      </select>
                                  </div>
                                   <div className="space-y-2">
                                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Ethnicity</label>
                                      <select
                                        value={formState.ethnicity}
                                        onChange={(e) => handleInputChange('ethnicity', e.target.value)}
                                        className="w-full rounded-lg border-gray-200 text-sm"
                                      >
                                        {ETHNICITY_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                      </select>
                                  </div>
                              </div>
                          )}
                      </div>
                  </div>

                  {/* Generate Button */}
                  <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-700 hover:to-purple-700 text-white rounded-xl font-bold shadow-lg shadow-brand-200/50 hover:shadow-xl hover:shadow-brand-300/50 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white/30 border-t-white"></div>
                        <span>Working Magic...</span>
                      </>
                    ) : (
                      <>
                        <SparklesIcon />
                        Generate Page
                      </>
                    )}
                  </button>
                  {/* Warning for Text-Based Puzzles */}
                   {(formState.activityType === ActivityType.WordSearch || formState.activityType === ActivityType.Crossword) && (
                      <p className="text-xs text-center text-amber-600 bg-amber-50 p-2 rounded-lg border border-amber-100">
                         <strong>Note:</strong> AI text generation can be experimental. Please check the spelling in the generated puzzle.
                      </p>
                   )}
                </div>
              </div>

              {/* Complexity Chart */}
              <div className="relative group">
                 <ComplexityChart formState={formState} />
                 {/* Helper Tooltip for chart */}
                 <div className="absolute -top-1 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs p-2 rounded max-w-xs shadow-lg pointer-events-none">
                    Preview difficulty & complexity to tune for your audience.
                 </div>
              </div>
            </div>

            {/* Right Column: Preview/Results */}
            <div className="lg:col-span-7">
               {error && (
                <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-200 mb-6 flex items-start animate-fadeIn">
                   <div className="mr-3 mt-0.5">
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                   </div>
                   {error}
                </div>
              )}

              {generatedImages.length > 0 ? (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">Your Creations</h2>
                    <button 
                      onClick={() => setGeneratedImages([])}
                      className="text-sm text-brand-600 hover:text-brand-800 font-medium px-3 py-1 hover:bg-brand-50 rounded-lg transition-colors"
                    >
                      Clear Workspace
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-10">
                    {generatedImages.map((img: GeneratedImage, idx: number) => (
                      <div key={img.id} className="bg-white rounded-2xl shadow-xl shadow-gray-200 overflow-hidden border border-gray-100 group">
                        <div className="relative bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] bg-gray-50 aspect-[3/4] w-full border-b border-gray-100 flex items-center justify-center">
                           {/* Image */}
                          <img 
                            src={img.url} 
                            alt={`Generated activity page ${idx + 1}`}
                            className="w-full h-full object-contain p-4 transition-transform duration-500 hover:scale-[1.02]"
                          />
                          
                          {/* Overlay Actions */}
                          <div className="absolute inset-0 bg-gray-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[1px]">
                             <button
                              onClick={() => setSelectedImage(img.url)}
                              className="bg-white text-gray-900 px-5 py-2.5 rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
                             >
                               <ExpandIcon />
                               Enlarge
                             </button>
                             <a 
                               href={img.url} 
                               download={`activity-page-${idx+1}.png`}
                               className="bg-brand-600 text-white px-5 py-2.5 rounded-full font-bold shadow-lg hover:bg-brand-700 hover:scale-105 transition-all flex items-center gap-2"
                               onClick={(e) => e.stopPropagation()}
                             >
                               <DownloadIcon />
                               Download
                             </a>
                          </div>
                        </div>
                        <div className="p-4 bg-white flex justify-between items-center">
                            <div>
                              <p className="font-bold text-gray-900">{img.type}</p>
                              <p className="text-xs text-gray-500 truncate max-w-xs mt-0.5">{img.prompt}</p>
                            </div>
                            <span className="text-xs font-mono text-gray-400 bg-gray-100 px-2 py-1 rounded">#{idx + 1}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="h-full min-h-[600px] flex flex-col items-center justify-center bg-white rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center group">
                  <div className="bg-brand-50 p-6 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                      <SparklesIcon className="w-8 h-8 text-brand-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Create?</h3>
                  <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
                    Fill out the form on the left to generate your custom activity pages. 
                    They will appear here instantly, ready to print!
                  </p>
                  
                  {/* Visual placeholder */}
                  <div className="mt-10 w-48 h-64 bg-gray-50 border border-gray-200 rounded-lg shadow-sm flex items-center justify-center relative">
                      <div className="absolute inset-x-4 top-4 h-2 bg-gray-200 rounded-full"></div>
                      <div className="absolute inset-x-4 top-8 h-2 bg-gray-200 rounded-full w-2/3"></div>
                      <span className="text-gray-300 text-6xl">?</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Template Modal */}
        {showTemplateModal && (
            <TemplateModal 
                activityType={formState.activityType}
                onSelect={(template) => handleInputChange('theme', template)}
                onClose={() => setShowTemplateModal(false)}
            />
        )}
      </section>
  )
}


export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'studio'>('landing');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Form State
  const [formState, setFormState] = useState<GeneratorFormState>({
    creationMode: CreationMode.Quick,
    quantity: 3,
    activityType: ActivityType.Coloring,
    theme: '',
    artStyle: ArtStyle.Simple,
    detailLevel: DetailLevel.Simple,
    ethnicity: Ethnicity.NotApplicable,
    mood: Mood.None,
    pageSize: PageSize.Letter,
    borderStyle: BorderStyle.None,
    includeAnswerKey: false
  });

  const handleInputChange = (field: keyof GeneratorFormState, value: any) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async () => {
    if (!formState.theme.trim()) {
      setError("Please describe what you'd like to create in the theme field.");
      return;
    }

    setLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const count = formState.creationMode === CreationMode.Batch ? formState.quantity : 1;
      
      const promises = Array.from({ length: count }).map((_, index) => 
        generateImage(formState, index)
          .then(url => ({
            id: crypto.randomUUID(),
            url,
            prompt: formState.theme,
            type: formState.activityType,
            timestamp: Date.now()
          }))
      );

      const results = await Promise.all(promises);
      setGeneratedImages(results);
      
    } catch (err: any) {
      setError(err.message || "Failed to generate activity pages. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const navigateToStudio = () => {
    setCurrentView('studio');
    window.scrollTo(0, 0);
  };

  const navigateToActivity = (type: ActivityType) => {
    handleInputChange('activityType', type);
    navigateToStudio();
  }

  const navigateToHome = () => {
    setCurrentView('landing');
    window.scrollTo(0, 0);
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-brand-100 selection:text-brand-900">
      
      {/* --- Header / Navigation --- */}
      <nav className="sticky top-0 z-40 w-full backdrop-blur-lg bg-white/80 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button onClick={navigateToHome} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="p-2 bg-gradient-to-br from-brand-500 to-purple-600 rounded-lg text-white shadow-md">
                <PrinterIcon className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-purple-800">
                Create & Color
              </span>
            </button>
            {currentView === 'landing' && (
              <button 
                onClick={navigateToStudio}
                className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Start Creating
              </button>
            )}
             {currentView === 'studio' && (
              <button 
                onClick={navigateToHome}
                className="text-gray-500 hover:text-gray-900 px-5 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Home
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* --- View Routing --- */}
      {currentView === 'landing' ? (
        <LandingPage 
            onStartCreating={navigateToStudio} 
            onSelectActivity={navigateToActivity}
        />
      ) : (
        <StudioPage 
          formState={formState}
          handleInputChange={handleInputChange}
          handleGenerate={handleGenerate}
          loading={loading}
          error={error}
          generatedImages={generatedImages}
          setGeneratedImages={setGeneratedImages}
          setSelectedImage={setSelectedImage}
          onBack={navigateToHome}
        />
      )}

      {/* --- Footer --- */}
      <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-2 opacity-80">
              <div className="p-1.5 bg-gray-100 rounded text-gray-600">
                <PrinterIcon className="w-4 h-4" />
              </div>
              <span className="font-bold text-gray-700">Create & Color Studio</span>
           </div>
           <p className="text-gray-400 text-sm">© {new Date().getFullYear()} AI Activity Generator. All rights reserved.</p>
        </div>
      </footer>

      {/* Image Zoom Modal */}
      {selectedImage && (
        <ImageModal 
          imageUrl={selectedImage} 
          onClose={() => setSelectedImage(null)} 
        />
      )}
    </div>
  );
}