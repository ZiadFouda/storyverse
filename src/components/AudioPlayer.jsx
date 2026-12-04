import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, Sparkles } from 'lucide-react';
import { playClickSound } from '../utils/soundEffects';

export default function AudioPlayer({ label, caption, characterName }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasSpeech, setHasSpeech] = useState(false);
  const utteranceRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setHasSpeech(true);
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const getVoiceSettings = () => {
    const name = (characterName || '').toLowerCase();
    if (name.includes('milo')) {
      return { pitch: 1.4, rate: 1.12 };
    } else if (name.includes('mr.')) {
      return { pitch: 0.9, rate: 0.98 };
    } else if (name.includes('miss') || name.includes('ms.') || name.includes('madame') || name.includes('andreia')) {
      return { pitch: 1.1, rate: 1.0 };
    } else {
      // Sophia
      return { pitch: 1.25, rate: 1.05 };
    }
  };

  const speak = (text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const { pitch, rate } = getVoiceSettings();
    utterance.pitch = pitch;
    utterance.rate = rate;

    // Pick English voice if available
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Microsoft') || v.name.includes('Samantha')));
    if (enVoice) utterance.voice = enVoice;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const togglePlay = () => {
    playClickSound();
    if (isPlaying) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
    } else {
      const textToSpeak = caption || `${characterName || 'Explorer'} introducing ${label}`;
      speak(textToSpeak);
      setIsPlaying(true);
    }
  };

  const replay = () => {
    playClickSound();
    const textToSpeak = caption || `${characterName || 'Explorer'} introducing ${label}`;
    speak(textToSpeak);
    setIsPlaying(true);
  };

  return (
    <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:px-4 sm:py-3 border border-white/20 w-full max-w-md mx-auto shadow-lg transition-all hover:border-white/30">
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={togglePlay}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-md ${
            isPlaying
              ? 'bg-[#FF9478] hover:bg-[#ef8468] text-white shadow-[#FF9478]/40 scale-105'
              : 'bg-[#F5C94A] hover:bg-[#e5b93a] text-[#173D72] shadow-[#F5C94A]/40 active:scale-95'
          }`}
          aria-label={isPlaying ? 'Pause Voice' : 'Play Voice'}
          title={isPlaying ? 'Pause' : 'Play voice acting'}
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
        </button>
        <button
          onClick={replay}
          className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center transition-all cursor-pointer text-white"
          aria-label="Replay Voice"
          title="Replay"
        >
          <RotateCcw size={14} />
        </button>
      </div>

      <div className="flex-1 min-w-[130px]">
        <div className="flex items-center gap-1.5">
          <Volume2 size={15} className={`flex-shrink-0 ${isPlaying ? 'text-[#54C6A3] animate-pulse' : 'text-[#F5C94A]'}`} />
          <span className="text-xs sm:text-sm font-bold text-white truncate">
            {characterName ? `${characterName}: ` : ''}{label}
          </span>
        </div>
        {caption && (
          <p className="text-[11px] sm:text-xs text-white/75 mt-0.5 italic line-clamp-2 leading-tight">
            &ldquo;{caption}&rdquo;
          </p>
        )}
      </div>

      {/* Animated Sound Wave or Indicator */}
      <div className="flex items-center gap-1 flex-shrink-0">
        {isPlaying ? (
          <div className="flex items-end gap-1 h-5 px-1.5 py-0.5 bg-[#54C6A3]/20 rounded-lg border border-[#54C6A3]/30">
            <span className="w-1 bg-[#54C6A3] rounded-full animate-bounce h-3" style={{ animationDelay: '0ms' }} />
            <span className="w-1 bg-[#54C6A3] rounded-full animate-bounce h-4" style={{ animationDelay: '150ms' }} />
            <span className="w-1 bg-[#54C6A3] rounded-full animate-bounce h-2" style={{ animationDelay: '300ms' }} />
            <span className="w-1 bg-[#54C6A3] rounded-full animate-bounce h-5" style={{ animationDelay: '75ms' }} />
          </div>
        ) : (
          <span className="text-[10px] sm:text-xs text-[#F5C94A] bg-[#F5C94A]/10 border border-[#F5C94A]/25 rounded-full px-2.5 py-0.5 font-semibold flex items-center gap-1">
            <Sparkles size={11} /> Voice Ready
          </span>
        )}
      </div>
    </div>
  );
}
