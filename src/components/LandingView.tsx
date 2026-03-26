import React from 'react';
import { motion } from 'motion/react';
import { Recycle, Leaf, Globe, Play, Mail, ArrowRight, CheckCircle2, Zap, ShieldCheck } from 'lucide-react';
import mafiaSampah from '../assets/mafia_sampah.png';
import heroBg from '../assets/hero-bg.jpg';

interface LandingViewProps {
  email: string;
  setEmail: (email: string) => void;
  isSubmitted: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onShowTrailer: () => void;
  onViewChange: (view: string) => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  email,
  setEmail,
  isSubmitted,
  onSubmit,
  onShowTrailer,
  onViewChange
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const input = document.querySelector('input[type="email"]') as HTMLInputElement;
    if (input) input.focus();
  };

  return (
    <div className="min-h-screen font-sans selection:bg-cosmic-yellow selection:text-forest-dark bg-forest-dark overflow-x-hidden">
      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="Hutan Rimba"
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/40 via-forest-dark/60 to-forest-dark"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-cosmic-yellow/20 text-cosmic-yellow text-sm font-semibold tracking-widest uppercase mb-6 border border-cosmic-yellow/30">
              Pemutaran Spesial Tayangan Dokumenter
            </span>
            <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-none">
              WASTE MANAGEMENT <br />
              <span className="text-cosmic-yellow">GENESIS</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
              Dari Studi Garbology, menginsirasi sebuah Tayangan visual terobosan yang mengungkap bagaimana kita bisa mengubah beban terbesar kita menjadi warisan terbesar kita.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto mb-12">
              {!isSubmitted ? (
                <form onSubmit={onSubmit} className="flex flex-col sm:flex-row w-full gap-2">
                  <div className="relative flex-grow">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 w-5 h-5" />
                    <input
                      type="email"
                      placeholder="Masukkan email Anda untuk menonton gratis"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-cosmic-yellow/50 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-4 bg-cosmic-yellow text-forest-dark font-bold rounded-xl hover:bg-white transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    Tonton Sekarang <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-full p-4 bg-forest-green/20 border border-forest-green/40 rounded-xl text-white font-medium flex items-center justify-center gap-3"
                >
                  <CheckCircle2 className="text-cosmic-yellow w-6 h-6" />
                  Terima kasih! Menyiapkan akses pemutaran Anda...
                </motion.div>
              )}
            </div>

            <button
              onClick={onShowTrailer}
              className="flex items-center gap-3 text-cosmic-yellow hover:text-white transition-all mx-auto group bg-white/5 hover:bg-white/10 px-6 py-3 rounded-full border border-cosmic-yellow/30"
            >
              <div className="w-8 h-8 rounded-full bg-cosmic-yellow flex items-center justify-center text-forest-dark group-hover:scale-110 transition-transform">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
              <span className="font-bold uppercase tracking-widest text-sm">Tonton Trailer</span>
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50 hidden md:block">
          <div className="w-1 h-12 rounded-full bg-gradient-to-b from-cosmic-yellow to-transparent"></div>
        </div>
      </header>

      {/* The Problem Section */}
      <section className="py-24 bg-white text-forest-dark">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                Ada alasan <span className="text-forest-green underline decoration-cosmic-yellow decoration-4">KENAPA</span> Anda tidak pernah tau apa yang terjadi setelah truk sampah pergi.
              </h2>
              <p className="text-lg text-forest-dark/80 mb-6 leading-relaxed">
                Selama beberapa dekade, kita diberitahu bahwa limbah adalah produk sampingan kemajuan yang tak terelakkan. Kita telah dikondisikan untuk "membuangnya," padahal tidak ada tempat yang benar-benar "jauh" untuk membuang.
              </p>
              <p className="text-lg text-forest-dark/80 mb-8 leading-relaxed">
                Enam komunitas di ambang kehancuran ekologis bersatu untuk melihat apakah mereka bisa merebut kembali tanah mereka. Hanya dengan menggunakan siklus alam itu sendiri.
              </p>

              <div className="space-y-4">
                {[
                  "Mungkinkah TPA bukan jawabannya?",
                  "Bisakah kita memulihkan kesehatan tanah hanya dalam 10 hari?",
                  "Kebenaran tersembunyi tentang daur ulang plastik.",
                  "Bagaimana proyek genesis lokal menyelamatkan jutaan orang."
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Zap className="w-6 h-6 text-forest-green shrink-0 mt-1" />
                    <span className="font-bold text-xl">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-cosmic-yellow rounded-2xl rotate-3"></div>
              <img
                src={mafiaSampah}
                alt="Mafia Sampah"
                className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-forest-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-forest-green/5 -skew-x-12 translate-x-1/4"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6">Apa yang terjadi selanjutnya mengubah hidup mereka <span className="text-cosmic-yellow">selamanya.</span></h2>
            <p className="text-xl text-white/70">Dan itu mungkin juga akan mengubah hidup Anda. Tayangan ini WAJIB DITONTON bagi siapa saja yang ingin mengembalikan kesehatan planet ke tangan mereka sendiri.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Globe className="w-10 h-10" />,
                title: "Restorasi Kesadaran",
                desc: "Temukan bagaimana ekosistem dibangun kembali dari nol menggunakan pengelolaan limbah biologis."
              },
              {
                icon: <Recycle className="w-10 h-10" />,
                title: "Genesis Sirkular",
                desc: "Pelajari rahasia sistem nol-limbah yang meniru efisiensi sempurna dari lantai hutan."
              },
              {
                icon: <Leaf className="w-10 h-10" />,
                title: "Jawaban Alam",
                desc: "Berhenti mengandalkan solusi kimia dan mulai gunakan kekuatan kehidupan mikrobia untuk menyembuhkan bumi."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-cosmic-yellow/50 transition-all group"
              >
                <div className="text-cosmic-yellow mb-6 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-cosmic-yellow text-forest-dark">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none uppercase">Tonton tayangan ini sebelum ada pihak yang ingin menghapus</h2>
            <p className="text-2xl mb-12 font-medium opacity-90">Hanya untuk beberapa hari, Anda dapat bergabung dalam pemutaran spesial Waste Management Genesis.</p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <button
                onClick={scrollToTop}
                className="px-12 py-6 bg-forest-dark text-white font-black text-xl rounded-2xl hover:bg-forest-green transition-all shadow-xl hover:shadow-forest-dark/20"
              >
                DAPATKAN AKSES GRATIS SEKARANG
              </button>
              <div className="flex items-center gap-2 text-forest-dark/60 font-bold uppercase tracking-widest text-sm">
                <ShieldCheck className="w-5 h-5" />
                Tidak Perlu Kartu Kredit
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-forest-dark border-t border-white/10 text-white/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center gap-2 text-white font-black text-2xl">
              <Recycle className="text-cosmic-yellow w-8 h-8" />
              SAMPAHKU: WASTE MANAGEMENT GENESIS
            </div>
            <nav className="flex flex-wrap justify-center gap-8 text-sm font-bold uppercase tracking-widest items-center">
              <button onClick={() => onViewChange('about')} className="hover:text-cosmic-yellow transition-colors">Tentang Kami</button>
              <button onClick={() => onViewChange('mission')} className="hover:text-cosmic-yellow transition-colors">Misi Kami</button>
              <button onClick={() => onViewChange('affiliate')} className="hover:text-cosmic-yellow transition-colors px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-cosmic-yellow/80">Afiliasi</button>
              <button onClick={() => onViewChange('terms')} className="hover:text-cosmic-yellow transition-colors">Syarat</button>
              <button onClick={() => onViewChange('privacy')} className="hover:text-cosmic-yellow transition-colors">Privasi</button>
            </nav>
          </div>

          <div className="max-w-4xl mx-auto text-center text-xs leading-relaxed opacity-40">
            <p className="mb-4">© 2026 - Waste Management Genesis™ - Hak Cipta Dilindungi Undang-Undang</p>
            <p>
              Misi kami adalah Pengelolaan dan Pengolahan limbah yang seharusnya berpegang pada prinsip Seimbang, Sinergis, dan Selaras berkelanjutan untuk semua. Informasi dan sumber daya yang dibagikan oleh Waste Management Genesis hanya untuk tujuan informasi dan tidak dimaksudkan untuk menggantikan konsultasi lingkungan profesional. Ulasan dan testimoni dari pendekatan tertentu mewakili pengalaman individu dan kami tidak menjamin hasil spesifik apa pun untuk situasi spesifik Anda.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
