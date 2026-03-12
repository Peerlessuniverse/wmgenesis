import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, FileText, Info } from 'lucide-react';

interface TermsViewProps {
  onBack: () => void;
}

export const TermsView: React.FC<TermsViewProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-forest-dark text-white font-sans py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-cosmic-yellow mb-12 hover:underline">
          <ArrowLeft className="w-5 h-5" /> Kembali
        </button>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl font-black mb-12 flex items-center gap-4">
            <FileText className="text-cosmic-yellow w-12 h-12" /> Syarat & Ketentuan
          </h1>
          <div className="prose prose-invert prose-lg max-w-none text-white/80 leading-relaxed space-y-8">
            <section>
              <h3 className="text-2xl font-black text-white flex items-center gap-2 mb-4">
                <Info className="text-cosmic-yellow" /> Penggunaan Informasi
              </h3>
              <p>
                Informasi dan sumber daya yang bagikan oleh Genesis Network hanyalah untuk tujuan informasi. Kami menganjurkan Anda tetap berkonsultasi dengan profesional lingkungan bersertifikat untuk aplikasi spesifik dalam kerangka hukum lokal Anda.
              </p>
            </section>
            <section>
              <h3 className="text-2xl font-black text-white mb-4">Hak Kekayaan Intelektual</h3>
              <p>
                Seluruh konten dalam aplikasi ini, termasuk dokumenter, teks, grafik, dan logo, adalah milik Waste Management Genesis Network™ dan dilindungi oleh hak cipta internasional. Penggunaan tanpa izin tertulis akan ditindaklanjuti secara hukum.
              </p>
            </section>
            <section>
              <h3 className="text-2xl font-black text-white mb-4">Ganti Rugi</h3>
              <p>
                Anda setuju untuk melepaskan Waste Management Genesis Network™ dari segala tanggung jawab atas kerugian atau kerusakan yang mungkin timbul akibat penerapan informasi yang disajikan. Setiap tindakan yang diambil pembaca adalah atas risiko mereka sendiri.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
