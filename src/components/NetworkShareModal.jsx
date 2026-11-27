import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, Smartphone, Copy, Check, X, QrCode } from 'lucide-react';
import { playClickSound } from '../utils/soundEffects';

export default function NetworkShareModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const localUrl = typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
    ? window.location.origin
    : 'http://192.168.100.14:5173';
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(localUrl)}`;

  const handleCopy = () => {
    playClickSound();
    navigator.clipboard.writeText(localUrl).catch(() => {});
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
              <h2 className="text-xl sm:text-2xl font-black text-white">Play on Any Device</h2>
              <div className="inline-flex items-center gap-1.5 mt-1 text-xs text-[#F5C94A] bg-[#F5C94A]/10 border border-[#F5C94A]/20 px-3 py-1 rounded-full font-bold">
                <Wifi size={13} /> Network: fouda 5G
              </div>
            </div>

            {/* QR Code */}
            <div className="bg-white p-3 rounded-2xl w-48 h-48 mx-auto mb-4 flex items-center justify-center shadow-lg border-2 border-[#F5C94A]">
              <img
                src={qrUrl}
                alt="Scan QR code to open Storyverse on mobile"
                className="w-full h-full object-contain"
                onError={(e) => {
                  // Fallback if offline
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div class="text-center text-xs text-gray-700 font-bold p-2">📷 Scan to Open:<br><span class="text-[11px] text-blue-600 font-mono mt-1 block">http://192.168.100.14:5173</span></div>';
                }}
              />
            </div>

            {/* Direct URL Box */}
            <div className="bg-white/10 rounded-2xl p-3 border border-white/10 flex items-center justify-between gap-2 mb-4">
              <span className="font-mono text-xs sm:text-sm text-[#F5C94A] font-bold truncate">
                {localUrl}
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 bg-[#F5C94A] hover:bg-[#e5b93a] text-[#173D72] px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 cursor-pointer shadow"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            {/* Instructions list */}
            <div className="space-y-1.5 text-xs text-white/75 bg-white/5 p-3.5 rounded-2xl border border-white/10 mb-4">
              <p className="flex items-start gap-1.5">
                <span className="text-[#54C6A3] font-bold">1.</span>
                <span>Connect your phone or tablet to <strong>fouda 5G</strong> Wi-Fi.</span>
              </p>
              <p className="flex items-start gap-1.5">
                <span className="text-[#54C6A3] font-bold">2.</span>
                <span>Open your camera or browser and go to the link above.</span>
              </p>
              <p className="flex items-start gap-1.5">
                <span className="text-[#54C6A3] font-bold">3.</span>
                <span>Enjoy STORYVERSE with full touch and audio on your phone!</span>
              </p>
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
