import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Star, MessageSquare, Download, ShieldCheck, Zap } from 'lucide-react';
import ebookCover from '../assets/ebook-bau-sampah.png';
import testimonies from '../assets/testimonies.png';

interface FreeGiftViewProps {
  onBack: () => void;
  onAffiliate: () => void;
}

export const FreeGiftView: React.FC<FreeGiftViewProps> = ({ onBack, onAffiliate }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-forest-dark font-sans selection:bg-cosmic-yellow selection:text-forest-dark">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-forest-dark/5 py-4 px-6 mb-8">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-forest-dark/40 hover:text-forest-green transition-colors"
          >
            ← Kembali ke Dokumenter
          </button>
          <div className="flex items-center gap-2 text-forest-green font-black text-xl">
            <ShieldCheck className="w-6 h-6" />
            GENESIS
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 pb-24">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24 pt-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-green/10 text-forest-green text-xs font-black uppercase tracking-widest mb-6">
              <Zap className="w-4 h-4" /> Ebook Gratis Eksklusif
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-[1.1] tracking-tighter text-forest-dark">
              Sistem <span className="text-forest-green italic">Masuk Akal</span> Untuk Orang Sibuk.
            </h1>
            <p className="text-xl text-forest-dark/70 mb-10 leading-relaxed font-medium">
              Ubah pola hidup Anda tanpa harus mengorbankan waktu berharga. Dapatkan sistem pengelolaan yang efisien dan praktis dari Genesis Network.
            </p>

            <div className="space-y-4 mb-12">
              {[
                "Hasil instan dalam 24 jam pertama",
                "Metode biologis yang aman untuk keluarga",
                "Cukup gunakan apa yang ada di rumah",
                "Bonus: Rahasia pengelolaan sisa organik"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-forest-green shadow-sm" />
                  <span className="font-bold text-lg">{item}</span>
                </div>
              ))}
            </div>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-forest-dark/5">
                <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                  <Download className="text-forest-green" /> Kirim Ebook ke Email Saya
                </h3>
                <div className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Nama Anda"
                    required
                    className="w-full p-4 bg-forest-dark/5 border-none rounded-2xl focus:ring-2 focus:ring-forest-green transition-all"
                  />
                  <input 
                    type="email" 
                    placeholder="Email Aktif"
                    required
                    className="w-full p-4 bg-forest-dark/5 border-none rounded-2xl focus:ring-2 focus:ring-forest-green transition-all"
                  />
                  <button className="w-full py-5 bg-forest-green text-white font-black rounded-2xl text-xl hover:bg-forest-dark transition-all shadow-xl hover:scale-[1.02] active:scale-95 flex justify-center items-center gap-3">
                    DAPATKAN SEKARANG <ArrowRight className="w-6 h-6" />
                  </button>
                </div>
                <p className="text-center text-[10px] uppercase font-bold text-forest-dark/30 mt-4 tracking-widest">
                  Kami membenci spam seperti Anda membenci bau sampah.
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-forest-green text-white p-10 rounded-[2.5rem] shadow-2xl text-center"
              >
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-cosmic-yellow" />
                <h3 className="text-3xl font-black mb-2">Berhasil Terkirim!</h3>
                <p className="text-lg opacity-90">Silakan cek inbox (atau folder spam) email Anda dalam 1-2 menit ke depan.</p>
              </motion.div>
            )}
          </motion.div>

          {/* Book Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-cosmic-yellow rounded-[3rem] -rotate-3 blur-2xl opacity-20"></div>
            <img 
              src={ebookCover} 
              alt="Ebook Checklist Bau Sampah Dapur"
              className="relative z-10 w-full max-w-md mx-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)] rounded-2xl transition-transform hover:scale-105 duration-500"
            />
          </motion.div>
        </div>

        {/* Social Proof / Testimonials */}
        <section className="bg-white rounded-[3rem] p-12 md:p-20 shadow-xl border border-forest-dark/5 overflow-hidden">
          <div className="text-center mb-16">
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-cosmic-yellow fill-cosmic-yellow" />
              ))}
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter">Sudah <span className="text-forest-green">Ratusan Rumah</span> Jadi Lebih Segar</h2>
            <p className="text-lg text-forest-dark/60 font-medium max-w-2xl mx-auto">
              Jangan hanya percaya kata kami. Lihat apa yang dikatakan mereka yang sudah mempraktikkan isi checklist ini.
            </p>
          </div>

          <div className="grid lg:grid-cols-1 gap-12 items-center">
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src={testimonies} 
                alt="Testimoni WhatsApp Pembaca"
                className="w-full max-w-4xl mx-auto rounded-3xl shadow-lg border border-forest-dark/5 hover:scale-[1.01] transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -right-6 bg-cosmic-yellow text-forest-dark p-6 rounded-3xl shadow-xl font-black italic text-lg hidden md:block">
                "Dapur jadi jauh lebih nyaman!"
              </div>
            </motion.div>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
          <div className="max-w-3xl mx-auto p-12 bg-forest-dark text-white rounded-[4rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(34,139,34,0.3),transparent)]"></div>
            <h2 className="text-4xl font-black mb-8 relative z-10">Tunggu Apa Lagi? Gratis Untuk Waktu Terbatas.</h2>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-12 py-6 bg-cosmic-yellow text-forest-dark font-black text-xl rounded-2xl hover:bg-white transition-all shadow-xl relative z-10"
            >
              YA, SAYA MAU EBOOKNYA!
            </button>
            <div className="mt-8 flex justify-center gap-8 opacity-40 relative z-10">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest"><MessageSquare className="w-4 h-4" /> 5-Star Reviews</div>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest"><ShieldCheck className="w-4 h-4" /> Trusted Solution</div>
            </div>
          </div>
        </div>

        {/* Affiliate Bottom Link */}
        <div className="mt-20 text-center">
          <button 
            onClick={onAffiliate}
            className="text-xs font-black uppercase tracking-[0.3em] text-forest-dark/20 hover:text-forest-green transition-colors"
          >
            Pelajari Program Afiliasi Kami
          </button>
        </div>
      </div>
    </div>
  );
};
