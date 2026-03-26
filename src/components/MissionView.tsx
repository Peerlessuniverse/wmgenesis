import React from 'react';
import { motion } from 'motion/react';
import { Globe, ArrowLeft, Target } from 'lucide-react';

interface MissionViewProps {
  onBack: () => void;
}

export const MissionView: React.FC<MissionViewProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-forest-dark text-white font-sans py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-cosmic-yellow mb-12 hover:underline">
          <ArrowLeft className="w-5 h-5" /> Kembali
        </button>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl font-black mb-12 flex items-center gap-4">
            <Target className="text-cosmic-yellow w-12 h-12" /> Misi Kami
          </h1>
          <div className="grid gap-12">
            <div className="p-10 bg-white/5 border border-white/10 rounded-3xl">
              <h3 className="text-2xl font-black mb-4 flex items-center gap-2">
                <Globe className="text-cosmic-yellow" /> Restorasi Kesadaran
              </h3>
              <p className="text-lg opacity-80 leading-relaxed font-light">
                Misi utama kami adalah mengubah Cara Pandang masyarakat terhadap sampah menjadi bernilai ekonomi dan ekosistem yang subur kembali melalui teknik pengelolaan limbah biologis versi yang kami kembangkan. Kami percaya tanah adalah kunci kesuburan dari segala kehidupan.
              </p>
            </div>
            <div className="p-10 bg-white/5 border border-white/10 rounded-3xl">
              <h3 className="text-2xl font-black mb-4">Pemberdayaan Lokal</h3>
              <p className="text-lg opacity-80 leading-relaxed font-light">
                Memberikan akses pengetahuan tanpa batas kepada komunitas lokal di seluruh Nusantara tentang cara membangun sistem ekonomi sirkular yang mandiri. Mengurangi ketergantungan pada solusi industri besar yang seringkali merusak.
              </p>
            </div>
            <div className="p-10 bg-white/5 border border-white/10 rounded-3xl">
              <h3 className="text-2xl font-black mb-4">Edukasi Berkelanjutan</h3>
              <p className="text-lg opacity-80 leading-relaxed font-light">
                Edukasi adalah kunci. Melalui "Micro Ebook dan Tayangan berupa Dokumenter," kami menyebarkan kesadaran universal bahwa solusi untuk krisis sampah ada di depan mata kita — yaitu Alam itu sendiri.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
