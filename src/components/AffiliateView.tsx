import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Recycle,
  DollarSign,
  TrendingUp,
  Users,
  ArrowUpRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { AffiliateDashboard } from './AffiliateDashboard';

interface AffiliateViewProps {
  onBack: () => void;
}

type AffiliateState = 'register' | 'dashboard';

export const AffiliateView: React.FC<AffiliateViewProps> = ({ onBack }) => {
  const MAYAR_LINK = "https://web.mayar.id/sign-in/referral/IbYvxIq";
  const [state, setState] = useState<AffiliateState>('register');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [affiliateData, setAffiliateData] = useState({
    name: 'Mohamad Tetuko',
    email: 'moh.tetuko@gmail.com',
    affiliateId: 'GEN-XYZ-2026'
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await import('axios').then(async axios => {
        return axios.default.post('/api/affiliate/register', {
          name: affiliateData.name,
          email: affiliateData.email,
          payout_method: 'Mayar Wallet'
        });
      });

      if (response.data.success) {
        setAffiliateData(response.data.data);
        // Briefly simulate to show loading then redirect
        setTimeout(() => {
          window.open(MAYAR_LINK, '_blank');
          setState('dashboard');
          setIsSubmitting(false);
        }, 800);
      }
    } catch (err) {
      console.error('Registration failed:', err);
      setIsSubmitting(false);
      alert('Terjadi kesalahan saat pendaftaran.');
    }
  };

  const renderRegister = () => (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Left Side - Value Proposition */}
      <div className="md:w-5/12 bg-forest-dark text-white p-12 md:px-20 md:py-24 flex flex-col justify-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-cosmic-yellow rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-forest-green rounded-full blur-[120px]"></div>
        </div>

        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="relative z-10"
        >
          <div className="flex items-center gap-3 font-black text-2xl tracking-tighter mb-16 hover:scale-105 transition-transform cursor-default">
            <Recycle className="text-cosmic-yellow w-10 h-10 animate-spin-slow" />
            <span>WMG <span className="text-cosmic-yellow">PARTNER</span></span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-10 leading-[0.9] tracking-tighter">
            PROMOSIKAN <br />
            <span className="text-cosmic-yellow italic underline decoration-white/10 underline-offset-8">KEBAIKAN,</span><br />
            DAPATKAN CUAN.
          </h1>

          <p className="text-xl text-white/60 mb-12 font-medium leading-relaxed max-w-md">
            Komisi 45% untuk setiap Ebook yang terjual melalui link Anda. Bantu kami menyembuhkan bumi sambil membangun kebebasan finansial Anda.
          </p>

          <div className="space-y-8">
            {[
              { icon: <DollarSign className="w-6 h-6" />, title: "Komisi Instan 45%", desc: "Rp 67.500 bersih untuk Anda per penjualan." },
              { icon: <TrendingUp className="w-6 h-6" />, title: "Track Real-Time", desc: "Pantau setiap klik dan konversi detik itu juga." },
              { icon: <Users className="w-6 h-6" />, title: "Support 24/7", desc: "Grup eksklusif untuk strategi promosi winning." }
            ].map((item, i) => (
              <div key={i} className="flex gap-5">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-cosmic-yellow shadow-inner">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-black text-lg text-white">{item.title}</h4>
                  <p className="text-sm text-white/40 font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right Side - Form */}
      <div className="md:w-7/12 p-12 md:px-24 md:py-24 flex flex-col justify-center bg-[#FDFCF8] relative shadow-2xl z-20">
        <motion.div
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="max-w-md w-full mx-auto"
        >
          <header className="mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter text-forest-dark">Daftar Affiliate</h2>
            <div className="h-2 w-20 bg-cosmic-yellow rounded-full mb-6"></div>
            <p className="text-forest-dark/40 font-black uppercase tracking-widest text-[10px] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-forest-green" /> Official WMG Partner Portal
            </p>
          </header>

          <form onSubmit={handleRegister} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-forest-dark/30 ml-2">Nama Lengkap</label>
              <input
                type="text"
                required
                value={affiliateData.name}
                onChange={e => setAffiliateData({ ...affiliateData, name: e.target.value })}
                className="w-full p-5 bg-white text-forest-dark rounded-3xl border border-forest-dark/5 focus:ring-4 focus:ring-cosmic-yellow/20 outline-none transition-all shadow-xl shadow-forest-dark/5"
                placeholder="Masukkan nama Anda..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-forest-dark/30 ml-2">Alamat Email</label>
              <input
                type="email"
                required
                value={affiliateData.email}
                onChange={e => setAffiliateData({ ...affiliateData, email: e.target.value })}
                className="w-full p-5 bg-white text-forest-dark rounded-3xl border border-forest-dark/5 focus:ring-4 focus:ring-cosmic-yellow/20 outline-none transition-all shadow-xl shadow-forest-dark/5"
                placeholder="email@bisnis.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-forest-dark/30 ml-2">Metode Penarikan</label>
              <select aria-label="Metode Penarikan" className="w-full p-5 bg-white text-forest-dark rounded-3xl border border-forest-dark/5 focus:ring-4 focus:ring-cosmic-yellow/20 outline-none transition-all shadow-xl shadow-forest-dark/5 appearance-none">
                <option>Mayar Wallet (Instan)</option>
                <option>Bank Transfer (BCA/Mandiri)</option>
                <option>E-Wallet (OVO/Gopay)</option>
              </select>
            </div>

            <button
              disabled={isSubmitting}
              className="group w-full py-6 bg-forest-dark text-white font-black rounded-3xl text-xl hover:bg-forest-green transition-all shadow-2xl hover:scale-[1.02] active:scale-95 mt-8 flex flex-col items-center justify-center gap-1 border-b-4 border-forest-green/30"
            >
              <div className="flex items-center gap-4">
                {isSubmitting ? (
                  <>Menghubungkan... <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>⏳</motion.div></>
                ) : (
                  <>JOIN PROGRAM AFILIASI <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                )}
              </div>
              <span className="text-[10px] opacity-40 uppercase tracking-widest">Akan dialihkan ke portal Mayar</span>
            </button>
          </form>

          <button
            onClick={onBack}
            className="mt-16 text-[10px] font-black uppercase tracking-[0.4em] text-forest-dark/20 hover:text-cosmic-yellow transition-colors w-full text-center"
          >
            ← Kembali ke Beranda
          </button>
        </motion.div>
      </div>
    </div>
  );

  return (
    <AnimatePresence mode="wait">
      {state === 'register' ? (
        <motion.div
          key="register"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {renderRegister()}
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
        >
          <AffiliateDashboard
            affiliateData={affiliateData}
            onBack={() => {
              if (affiliateData.affiliateId === 'GEN-XYZ-2026') {
                setState('register'); // Go back to reg for demo if using dummy
              } else {
                onBack(); // Real logout back to app
              }
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
