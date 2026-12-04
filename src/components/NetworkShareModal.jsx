import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Smartphone, Copy, Check, X, Download } from 'lucide-react';
import { playClickSound } from '../utils/soundEffects';

export default function NetworkShareModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const publicUrl = 'https://ziadfouda.github.io/storyverse/';
  const qrImgSrc = `${import.meta.env.BASE_URL}storyverse-qr.png`;
  const posterImgSrc = `${import.meta.env.BASE_URL}storyverse-poster-qr.png`;

  const handleCopy = () => {
    playClickSound();
    navigator.clipboard.writeText(publicUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-[#173D72] via-[#0f2850] to-[#0a1628] rounded-3xl p-5 sm:p-7 max-w-md w-full border border-white/20 shadow-2xl relative"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/50 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="text-center mb-5">
              <div className="w-12 h-12 mx-auto mb-2 rounded-2xl bg-[#54C6A3]/20 border border-[#54C6A3]/40 flex items-center justify-center text-[#54C6A3]">
                <Smartphone size={26} />
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">Scan & Play Anywhere</h2>
              <div className="inline-flex items-center gap-1.5 mt-1 text-xs text-[#F5C94A] bg-[#F5C94A]/10 border border-[#F5C94A]/20 px-3 py-1 rounded-full font-bold">
                <Globe size={13} /> Works on Any Phone or Tablet
              </div>
            </div>

            {/* QR Code */}
            <div className="bg-white p-2.5 rounded-2xl w-52 h-52 mx-auto mb-4 flex items-center justify-center shadow-lg border-2 border-[#F5C94A]">
              <img
                src={qrImgSrc}
                alt="Scan QR code to open STORYVERSE on mobile"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            {/* Direct URL Box */}
            <div className="bg-white/10 rounded-2xl p-3 border border-white/10 flex items-center justify-between gap-2 mb-4">
              <span className="font-mono text-xs sm:text-sm text-[#F5C94A] font-bold truncate">
                {publicUrl}
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 bg-[#F5C94A] hover:bg-[#e5b93a] text-[#173D72] px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 cursor-pointer shadow"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            {/* Download Buttons */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <a
                href={qrImgSrc}
                download="storyverse-qr.png"
                onClick={playClickSound}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#54C6A3]/20 hover:bg-[#54C6A3]/30 text-[#54C6A3] border border-[#54C6A3]/40 text-xs font-bold transition-all"
              >
                <Download size={14} /> Save QR
              </a>
              <a
                href={posterImgSrc}
                download="storyverse-book-qr-poster.png"
                onClick={playClickSound}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F5C94A]/20 hover:bg-[#F5C94A]/30 text-[#F5C94A] border border-[#F5C94A]/40 text-xs font-bold transition-all"
              >
                <Download size={14} /> Save Poster
              </a>
            </div>

            {/* Action buttons */}
            <button
              onClick={onClose}
              className="w-full py-3 bg-white/15 hover:bg-white/20 active:scale-95 text-white font-bold rounded-xl text-sm transition-all cursor-pointer"
            >
              Done
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
