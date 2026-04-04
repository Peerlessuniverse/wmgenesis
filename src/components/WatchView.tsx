import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'motion/react';
import { Share2, MessageSquare, Award, ArrowRight, BookOpen, Star, ShieldCheck } from 'lucide-react';
import bookCover from '../assets/book-cover.png';

interface WatchViewProps {
  onFreeGift: () => void;
  onAffiliate: () => void;
}

export const WatchView: React.FC<WatchViewProps> = ({ onFreeGift, onAffiliate }) => {
  const [showDelayedContent, setShowDelayedContent] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 23,
    minutes: 57,
    seconds: 28
  });

  useEffect(() => {
    // Check if redirected from successful payment
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('status') === 'success') {
      setPurchaseSuccess(true);
      setShowDelayedContent(true);
      // Clean up URL
      const newUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
    }

    // Check if user already saw the content before
    const hasVisited = localStorage.getItem('wmg_watch_visited') === 'true';
    if (hasVisited) {
      setShowDelayedContent(true);
    }

    // Timer for countdown
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    // Delay showing content for 1 minute (60000ms) only for first-time visitors
    let delayTimer: any;
    if (!hasVisited) {
      delayTimer = setTimeout(() => {
        setShowDelayedContent(true);
        localStorage.setItem('wmg_watch_visited', 'true');
      }, 60000);
    }

    return () => {
      clearInterval(timer);
      if (delayTimer) clearTimeout(delayTimer);
    };
  }, []);

  const handleCreatePayment = async () => {
    setIsPaying(true);
    setPaymentError(null);

    const affiliateId = localStorage.getItem('wmg_affiliate_ref');

    try {
      const response = await axios.post('/api/payment/create', { affiliateId });

      if (response.data.success && response.data.url) {
        // Redirect to Mayar payment link
        window.location.href = response.data.url;
      } else {
        throw new Error('Gagal mendapatkan link pembayaran');
      }
    } catch (error: any) {
      console.error('Payment Error:', error);
      setPaymentError(error.response?.data?.message || 'Terjadi kesalahan saat menyiapkan pembayaran.');
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-cosmic-yellow selection:text-forest-dark flex flex-col items-center py-12 px-6 relative overflow-hidden">
      {/* Theater Atmosphere Elements */}
      <div className="film-grain z-[100]"></div>
      <div className="curtain-left"></div>
      <div className="curtain-right"></div>
      <div className="theater-floor z-0"></div>

      {/* Main Projector Spotlight from top onto the screen */}
      <div className="projector-spotlight"></div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="max-w-6xl w-full text-center z-30"
      >
        <div className="mb-16">
          <AnimatePresence>
            {purchaseSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="mb-8 p-6 bg-forest-green text-white rounded-[2rem] border border-white/20 shadow-2xl flex flex-col items-center gap-2"
              >
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-cosmic-yellow underline-none">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black tracking-tight">PEMBAYARAN BERHASIL!</h2>
                <p className="text-white/80 font-medium italic">Akses Anda ke Genesis Report telah Terbuka.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter relative">
            <span className="cinema-text-simple">Selamat Datang di pemutaran Spesial Tayangan</span> <br />
            <span className="text-cosmic-yellow italic drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]">Waste Management Genesis</span>
          </h1>
          <p className="text-sm md:text-lg text-white/40 uppercase tracking-[0.4em] font-bold">-Kembali ke Titik Nol-</p>
        </div>

        {/* Video Player Section with Screen Glow */}
        <div className="relative mb-20 group">
          <div className="screen-glow"></div>
          <div className="relative aspect-video bg-black rounded-lg overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] border-[12px] border-[#1a1a1a] theater-shadow">
            <iframe
              src="https://www.youtube.com/embed/xHEhe9Qt5xs?autoplay=0&showinfo=0&rel=0"
              title="Waste Management Genesis Full Documentary"
              className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity duration-700"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          {/* Subtle reflection on the "floor" in front of screen */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-20 bg-white/5 blur-3xl rounded-full opacity-30"></div>
        </div>

        {/* Countdown Section */}
        {!showDelayedContent && (
          <div className="flex flex-col items-center mb-20">
            <p className="text-xl font-bold mb-8 text-white/80">Waktu Pemutaran Gratis akan berakhir dalam:</p>

            <div className="flex gap-3 md:gap-6">
              {[
                { label: 'days', value: timeLeft.days },
                { label: 'hours', value: timeLeft.hours },
                { label: 'mins', value: timeLeft.minutes },
                { label: 'secs', value: timeLeft.seconds }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-16 h-16 md:w-24 md:h-24 bg-white/5 backdrop-blur-md border border-white/10 text-cosmic-yellow rounded-2xl flex items-center justify-center text-3xl md:text-5xl font-black mb-3 shadow-xl">
                    {item.value.toString().padStart(2, '0')}
                  </div>
                  <span className="text-[10px] md:text-xs font-black text-white/40 uppercase tracking-[0.2em]">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Delayed Content Section */}
        <AnimatePresence>
          {showDelayedContent && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-left grid lg:grid-cols-3 gap-12 border-t border-white/10 pt-20"
            >
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4 mb-8">
                  <span className="px-4 py-1.5 bg-cosmic-yellow text-forest-dark text-xs font-black uppercase rounded-full">Eksklusif</span>
                  <span className="text-white/40 text-sm font-bold tracking-widest uppercase">Waste Management Genesis Report</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight tracking-tighter">
                  Waste Management Genesis: <br />
                  <span className="text-cosmic-yellow">Kembali ke Titik Nol</span>
                </h2>

                <p className="text-xl text-white/70 leading-relaxed mb-10 font-light">
                  Krisis sampah global bukan lagi berita biasa. Ini darurat. Setiap hari, 2 miliar ton sampah diproduksi di seluruh dunia. Jika tidak ada perubahan, jumlah ini akan melonjak menjadi 3,4 miliar ton pada tahun 2050.
                  "Waste Management Genesis" mengajak Anda melihat beyond tempat pembuangan akhir. Melalui analisis garbologi dan ekonomi sirkular, buku ini membongkar mitos dekomposisi dan kegagalan sistem linear.
                </p>

                <div className="flex flex-wrap gap-4 mb-16">
                  <button className="flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all font-black uppercase tracking-widest text-sm">
                    <Share2 className="w-5 h-5 text-cosmic-yellow" /> Bagikan
                  </button>
                  <button className="flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all font-black uppercase tracking-widest text-sm">
                    <MessageSquare className="w-5 h-5 text-cosmic-yellow" /> Diskusi
                  </button>
                </div>

                <div className="p-10 rounded-[2.5rem] bg-forest-green/10 border border-forest-green/20 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cosmic-yellow/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                  <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                    <Award className="text-cosmic-yellow w-8 h-8" /> Catatan Penulis
                  </h3>
                  <p className="text-white/60 italic text-lg leading-relaxed font-light">
                    "Kami ingin menunjukkan bahwa setiap individu memiliki kekuatan untuk menjadi agen perubahan. Tayangan ini bukan hanya tentang sampah, ini tentang bagaimana kita melihat dunia sebagai satu ekosistem yang saling terhubung."
                  </p>
                </div>
              </div>

              <div className="space-y-8">
                {/* Book Cover Visual */}
                <div className="relative group perspective-1000">
                  <motion.div
                    whileHover={{ rotateY: -10, rotateX: 5, scale: 1.05 }}
                    className="relative z-10 rounded-[2rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border border-white/10"
                  >
                    <img
                      src={bookCover}
                      alt="Waste Management Genesis Book Cover"
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                      <p className="text-cosmic-yellow font-black text-sm uppercase tracking-widest">Digital Edition + Bonus</p>
                    </div>
                  </motion.div>
                  {/* Decorative glow */}
                  <div className="absolute -inset-4 bg-cosmic-yellow/20 blur-3xl rounded-full opacity-50 group-hover:opacity-80 transition-opacity -z-10"></div>
                </div>

                <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-sm relative overflow-hidden">
                  <div className="flex items-center gap-2 mb-6">
                    <Star className="w-5 h-5 text-cosmic-yellow fill-cosmic-yellow" />
                    <Star className="w-5 h-5 text-cosmic-yellow fill-cosmic-yellow" />
                    <Star className="w-5 h-5 text-cosmic-yellow fill-cosmic-yellow" />
                    <Star className="w-5 h-5 text-cosmic-yellow fill-cosmic-yellow" />
                    <Star className="w-5 h-5 text-cosmic-yellow fill-cosmic-yellow" />
                    <span className="text-xs font-bold text-white/40 ml-2">5.0 (482+)</span>
                  </div>

                  <h4 className="font-black text-xl mb-6 uppercase tracking-widest text-cosmic-yellow flex items-center gap-2">
                    <BookOpen className="w-5 h-5" /> Isi Dalam Buku
                  </h4>
                  <ul className="space-y-5">
                    {[
                      "Rahasia Restorasi Tanah Cepat",
                      "Cheat Sheet Pemilahan Biologis",
                      "Blueprint Bisnis Sirkular",
                      "Akses 1-on-1 Forum Genesis"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <ShieldCheck className="w-4 h-4 text-forest-green" />
                        <span className="text-sm font-bold opacity-80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-10 rounded-[2.5rem] bg-cosmic-yellow text-forest-dark shadow-[0_20px_50px_rgba(242,125,38,0.3)] relative overflow-hidden">
                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -top-4 -right-4 w-24 h-24 bg-forest-dark/10 rounded-full flex items-center justify-center rotate-12"
                  >
                    <ArrowRight className="w-12 h-12 opacity-20" />
                  </motion.div>

                  <h4 className="font-black text-3xl mb-4 uppercase leading-none tracking-tighter">Claim WMG Anda!</h4>
                  <p className="text-sm font-bold mb-8 opacity-90 leading-relaxed">
                    Ubah pengetahuan menjadi aksi nyata. Dapatkan Buku ini -Kembali ke Titik Nol- dan bantu kami mendanai restorasi lingkungan global.
                  </p>
                  <button
                    onClick={handleCreatePayment}
                    disabled={isPaying}
                    className={`w-full py-5 ${isPaying ? 'bg-forest-light' : 'bg-forest-dark'} text-white font-black rounded-2xl hover:bg-forest-green transition-all shadow-xl hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3`}
                  >
                    {isPaying ? (
                      <>Menyiapkan Pembayaran... <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>⏳</motion.div></>
                    ) : (
                      <>Miliki Sekarang <ArrowRight className="w-6 h-6" /></>
                    )}
                  </button>
                  {paymentError && (
                    <p className="text-[10px] text-red-900 font-bold mt-2 text-center bg-red-100 p-2 rounded-lg">{paymentError}</p>
                  )}
                  <p className="text-[10px] text-center font-black uppercase tracking-widest mt-4 opacity-50">Instant Digital Delivery</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={onAffiliate}
          className="mt-24 text-xs font-black uppercase tracking-[0.3em] text-white/20 hover:text-cosmic-yellow transition-colors pb-12"
        >
          Peluang Afiliasi
        </button>
      </motion.div>
    </div>
  );
};
