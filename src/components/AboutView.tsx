import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

interface AboutViewProps {
  onBack: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-forest-dark text-white font-sans py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-cosmic-yellow mb-12 hover:underline">
          <ArrowLeft className="w-5 h-5" /> Kembali
        </button>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl font-black mb-8 flex items-center gap-4">
            <ShieldCheck className="text-cosmic-yellow w-12 h-12" /> Tentang Kami
          </h1>
          <div className="prose prose-invert prose-lg max-w-none text-white/80 leading-relaxed">
            <p className="mb-6">
              Waste Management Genesis™ adalah sebuah Produk karya tulis semi ilmiah hasil pemikiran dari sampahku.com yang didedikasikan untuk menjawab permasalahan sampah di Nusantara kuhsusnya Jawa Barat dengan cara mendefinisikan ulang cara manusia melihat limbah. Kami percaya bahwa limbah bukanlah masalah yang harus disembunyikan, melainkan sumber daya yang harus dikelola dengan cerdas.
            </p>
            <p className="mb-6">
              Melalui dokumenter, edukasi, dan proyek lapangan, kami menginspirasi ribuan orang untuk kembali ke "Titik Nol" — sebuah kondisi di mana setiap tindakan kita harmonis dengan siklus biologis bumi.
            </p>
            <p>
              Bergabunglah dengan kami dalam perjalanan memulihkan bumi, satu langkah kecil setiap kalinya.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
