import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';

interface PrivacyViewProps {
  onBack: () => void;
}

export const PrivacyView: React.FC<PrivacyViewProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-forest-dark text-white font-sans py-20 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <button onClick={onBack} className="flex items-center gap-2 text-cosmic-yellow mb-12 hover:underline transition-all">
          <ArrowLeft className="w-5 h-5 transition-transform hover:-translate-x-1" /> Kembali
        </button>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl font-black mb-12 flex items-center gap-4">
            <Lock className="text-cosmic-yellow w-12 h-12" /> Kebijakan Privasi
          </h1>
          <div className="prose prose-invert prose-lg max-w-none text-white/80 space-y-8 leading-relaxed">
            <div className="bg-white/5 p-10 border border-white/10 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cosmic-yellow/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-cosmic-yellow/10 transition-colors"></div>
              <h3 className="text-2xl font-black text-white flex items-center gap-3 mb-6 font-display uppercase tracking-widest">
                <ShieldCheck className="text-cosmic-yellow w-8 h-8" /> 100% Privasi Anda Terjamin
              </h3>
              <p className="mb-6 font-light">
                Kami sangat menghargai privasi Anda dan berkomitmen untuk melindunginya dengan sungguh-sungguh. Segala informasi pribadi yang Anda sampaikan kepada kami hanya akan digunakan untuk memproses permintaan Anda guna mengakses semua konten kami atau menerima hadiah gratis ("Free Gift") yang kami tawarkan.
              </p>
              <p className="font-light">
                Kami tidak akan pernah menjual, menyewakan, atau mendistribusikan informasi pribadi Anda kepada pihak mana pun tanpa persetujuan eksplisit Anda. Kepercayaan Anda adalah prioritas nomor satu kami.
              </p>
            </div>
            <section className="px-6 space-y-6">
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Data yang Kami Kumpulkan</h3>
              <p className="font-light opacity-80">
                Kami mengumpulkan alamat email Anda saat Anda mendaftar untuk menonton konten tayangan dokumenter kami secara gratis. Data ini membantu kami memberikan akses yang dipersonalisasi dan update sesekali tentang proyek baru kami. Anda memiliki kebebasan penuh untuk berhenti berlangganan kapan pun melalui tautan yang tersedia di setiap email.
              </p>
            </section>
            <section className="px-6 space-y-6">
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Penggunaan Cookie</h3>
              <p className="font-light opacity-80">
                Situs kami menggunakan cookie teknis yang esensial untuk fungsi navigasi dan performa yang optimal. Hal ini membantu kami memahami bagaimana penonton berinteraksi dengan konten kami agar kami dapat memberikan pengalaman yang semakin baik di masa depan.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
