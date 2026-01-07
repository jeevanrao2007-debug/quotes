
import React, { useState, useCallback, useEffect } from 'react';
import { QUOTES } from './constants';
import { Quote } from './types';
import { QuoteIcon, RefreshIcon, CopyIcon, TwitterIcon } from './components/Icon';

const App: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState<Quote>(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const getNewQuote = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    // Slight delay for the fade-out effect to feel smooth
    setTimeout(() => {
      let newQuote;
      // Ensure we don't get the same quote twice in a row
      do {
        newQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
      } while (newQuote.text === currentQuote.text && QUOTES.length > 1);
      
      setCurrentQuote(newQuote);
      setIsAnimating(false);
    }, 400);
  }, [currentQuote, isAnimating]);

  const handleCopy = () => {
    const textToCopy = `"${currentQuote.text}" — ${currentQuote.author}`;
    navigator.clipboard.writeText(textToCopy);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  const shareToTwitter = () => {
    const text = encodeURIComponent(`"${currentQuote.text}" — ${currentQuote.author} #ZenQuotes #Inspiration`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  };

  // Keyboard shortcut: Space to refresh
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        getNewQuote();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [getNewQuote]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 animate-gradient overflow-hidden selection:bg-pink-200">
      
      {/* Header Branding */}
      <header className="fixed top-12 text-center pointer-events-none">
        <h1 className="text-white text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-2xl flex items-center justify-center gap-3">
          <span className="bg-white text-indigo-600 rounded-2xl px-3 py-1 shadow-lg transform -rotate-2">Zen</span>
          <span className="drop-shadow-md">Quotes</span>
        </h1>
        <p className="text-white/70 text-xs mt-4 uppercase tracking-[0.3em] font-bold">
          Daily Wisdom & Inspiration
        </p>
      </header>

      {/* Quote Card Container */}
      <main className="w-full max-w-2xl relative z-10">
        <div 
          className={`relative w-full bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[3rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] p-10 md:p-16 transition-all duration-500 ease-out transform ${
            isAnimating ? 'opacity-0 scale-95 translate-y-8 rotate-1' : 'opacity-100 scale-100 translate-y-0 rotate-0'
          }`}
        >
          {/* Decorative Quote Icon */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-indigo-600 p-5 rounded-3xl shadow-2xl transform transition-transform hover:scale-110">
            <QuoteIcon className="w-10 h-10" />
          </div>

          <div className="flex flex-col h-full items-center text-center">
            {/* Category Tag */}
            <span className="mb-8 px-4 py-1.5 bg-indigo-500/30 text-indigo-100 rounded-full text-[10px] uppercase font-bold tracking-widest border border-white/10">
              {currentQuote.category}
            </span>

            {/* Quote Text */}
            <blockquote className="relative mb-10">
              <p className="font-serif italic text-white text-3xl md:text-5xl leading-tight drop-shadow-sm">
                "{currentQuote.text}"
              </p>
            </blockquote>

            {/* Author */}
            <div className="mb-12">
              <div className="w-12 h-1 bg-gradient-to-r from-pink-400 to-indigo-400 mx-auto mb-4 rounded-full opacity-60"></div>
              <p className="text-white/90 font-semibold text-xl tracking-wide">
                — {currentQuote.author}
              </p>
            </div>

            {/* Actions Section */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 mt-auto">
              {/* Primary Action */}
              <button
                onClick={getNewQuote}
                disabled={isAnimating}
                className="group relative flex items-center justify-center gap-3 bg-white text-indigo-600 font-bold py-5 px-8 rounded-2xl shadow-xl transition-all active:scale-95 hover:bg-indigo-50 hover:shadow-white/20 overflow-hidden"
              >
                <RefreshIcon className={`w-6 h-6 transition-transform duration-700 ${isAnimating ? 'rotate-180' : 'group-hover:rotate-45'}`} />
                <span className="text-lg">New Quote</span>
              </button>

              {/* Secondary Actions */}
              <div className="flex gap-4">
                <button
                  onClick={handleCopy}
                  className="flex-1 group flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white rounded-2xl transition-all hover:bg-white/20 active:scale-95 relative"
                  title="Copy to clipboard"
                >
                  {copyFeedback ? (
                    <span className="text-green-400 font-bold animate-bounce text-sm">Copied!</span>
                  ) : (
                    <>
                      <CopyIcon className="w-5 h-5 opacity-70 group-hover:opacity-100" />
                      <span className="text-sm font-medium">Copy</span>
                    </>
                  )}
                </button>
                
                <button
                  onClick={shareToTwitter}
                  className="flex-1 group flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white rounded-2xl transition-all hover:bg-white/20 active:scale-95"
                  title="Share on X"
                >
                  <TwitterIcon className="w-5 h-5 opacity-70 group-hover:opacity-100" />
                  <span className="text-sm font-medium">Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Accessibility Hint */}
        <p className="text-center mt-8 text-white/40 text-sm font-medium hidden md:block">
          Press <kbd className="bg-white/10 px-2 py-1 rounded border border-white/20 mx-1 text-white/60">Space</kbd> for a new dose of wisdom
        </p>
      </main>

      {/* Footer / Copyright */}
      <footer className="fixed bottom-8 text-white/30 text-[10px] uppercase tracking-widest font-semibold">
        &copy; {new Date().getFullYear()} ZenQuotes Studio • Pure Wisdom
      </footer>
    </div>
  );
};

export default App;
