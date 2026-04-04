import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Info, Mail, ArrowRight } from 'lucide-react';

import wasteMountain from '../assets/waste-mountain.png';

interface CookieBannerProps {
  show: boolean;
  onAccept: () => void;
  onClose: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ show, onAccept, onClose }) => (
  <AnimatePresence>
    {show && (
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
      >
        <div className="max-w-4xl mx-auto bg-white text-forest-dark p-6 rounded-2xl shadow-2xl border border-forest-green/20 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-shrink-0 bg-cosmic-yellow/20 p-3 rounded-full">
            <Info className="text-forest-green w-6 h-6" />
          </div>
          <div className="flex-grow text-center md:text-left">
            <h4 className="font-bold text-lg mb-1">Kebijakan Cookie</h4>
            <p className="text-sm text-forest-dark/70">Kami menggunakan cookie untuk meningkatkan pengalaman Anda di situs kami. Dengan melanjutkan, Anda menyetujui penggunaan cookie kami.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button
              onClick={onAccept}
              className="flex-grow md:flex-grow-0 px-8 py-3 bg-forest-green text-white font-bold rounded-xl hover:bg-forest-dark transition-colors"
            >
              Setuju
            </button>
            <button
              onClick={onClose}
              className="px-4 py-3 text-forest-dark/50 hover:text-forest-dark transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

interface ExitPopupProps {
  show: boolean;
  email: string;
  setEmail: (email: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onFreeGift: () => void;
  onClose: () => void;
}

export const ExitPopup: React.FC<ExitPopupProps> = ({ show, email, setEmail, onSubmit, onFreeGift, onClose }) => (
  <AnimatePresence>
    {show && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-forest-dark/80 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative max-w-xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
        >
          <button
            onClick={onClose}
            title="Tutup"
            className="absolute top-4 right-4 p-2 text-forest-dark/30 hover:text-forest-dark transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="grid md:grid-cols-2">
            <div className="hidden md:block relative">
              <img
                src={wasteMountain}
                alt="Gunungan Sampah"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-forest-green/20"></div>
            </div>
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <span className="text-forest-green font-black text-xs uppercase tracking-widest mb-2 block">Tunggu Sebentar!</span>
              <h3 className="text-3xl font-black text-forest-dark mb-4 leading-tight">Jangan Pergi Dulu!</h3>
              <p className="text-forest-dark/70 mb-8 text-sm leading-relaxed">
                Dapatkan "Sistem Masuk akal untuk orang sibuk" secara GRATIS sebelum Anda pergi.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={onFreeGift}
                  className="w-full py-4 bg-cosmic-yellow text-forest-dark font-black rounded-xl hover:bg-forest-green hover:text-white transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  KLIK UNTUK FREE GIFT <ArrowRight className="w-4 h-4" />
                </button>
                <div className="relative py-2 flex items-center">
                  <div className="flex-grow border-t border-forest-dark/10"></div>
                  <span className="px-3 text-[10px] font-black uppercase text-forest-dark/20">atau</span>
                  <div className="flex-grow border-t border-forest-dark/10"></div>
                </div>
                <form onSubmit={onSubmit} className="space-y-3">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-dark/30 w-5 h-5" />
                    <input
                      type="email"
                      placeholder="Email Anda"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-forest-dark/5 border border-forest-dark/10 rounded-xl text-forest-dark placeholder:text-forest-dark/30 focus:outline-none focus:ring-2 focus:ring-forest-green/50 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 border-2 border-forest-green text-forest-green font-black rounded-xl hover:bg-forest-green hover:text-white transition-all"
                  >
                    KIRIMKAN PANDUAN
                  </button>
                </form>
              </div>
              <p className="mt-4 text-[10px] text-forest-dark/40 text-center uppercase tracking-widest font-bold">
                Privasi Anda Terjamin 100%
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

interface TrailerModalProps {
  show: boolean;
  onClose: () => void;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({ show, onClose }) => (
  <AnimatePresence>
    {show && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-10 bg-forest-dark/95 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
        >
          <button
            onClick={onClose}
            title="Tutup"
            className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-cosmic-yellow text-white hover:text-forest-dark rounded-full transition-all z-20"
          >
            <X className="w-6 h-6" />
          </button>
          
          <iframe
            src="https://www.youtube.com/embed/se_B5MiaNq4?si=xq26619TybbKOIQM&autoplay=1"
            title="Waste Management Genesis Trailer"
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
