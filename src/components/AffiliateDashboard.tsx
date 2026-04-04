import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Recycle, 
  DollarSign, 
  TrendingUp, 
  Users, 
  Copy, 
  CheckCircle2, 
  ExternalLink, 
  Wallet, 
  BarChart3, 
  ArrowUpRight,
  ShieldCheck,
  Package,
  Clock,
  ChevronRight,
  AlertCircle,
  Download,
  Zap
} from 'lucide-react';

interface AffiliateDashboardProps {
  onBack: () => void;
  affiliateData: {
    name: string;
    email: string;
    affiliateId: string;
  };
}

export const AffiliateDashboard: React.FC<AffiliateDashboardProps> = ({ onBack, affiliateData }) => {
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [backendStats, setBackendStats] = useState({
    totalClicks: '0',
    conversions: '0',
    totalCommission: '0',
    balance: '0',
    recentSales: []
  });

  React.useEffect(() => {
    import('axios').then(async axios => {
      try {
        const res = await axios.default.get(`/api/affiliate/stats/${affiliateData.affiliateData?.affiliate_id || affiliateData.affiliateId}`);
        if (res.data.success) {
          setBackendStats({
            totalClicks: res.data.stats.totalClicks.toString(),
            conversions: res.data.stats.conversions.toString(),
            totalCommission: new Intl.NumberFormat('id-ID').format(res.data.stats.totalCommission),
            balance: new Intl.NumberFormat('id-ID').format(res.data.stats.balance),
            recentSales: res.data.stats.recentSales.map((s: any) => ({
              id: `#${s.order_id.substring(0, 4)}`,
              date: new Date(s.created_at).toLocaleDateString('id-ID'),
              amount: new Intl.NumberFormat('id-ID').format(s.amount),
              commission: new Intl.NumberFormat('id-ID').format(s.commission),
              status: s.status
            }))
          });
        }
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      } finally {
        setLoading(false);
      }
    });
  }, [affiliateData]);

  const stats = [
    { label: 'Total Klik', value: backendStats.totalClicks, icon: <TrendingUp className="w-5 h-5" />, color: 'bg-blue-500' },
    { label: 'Konversi', value: backendStats.conversions, icon: <BarChart3 className="w-5 h-5" />, color: 'bg-forest-green' },
    { label: 'Komisi (IDR)', value: backendStats.totalCommission, icon: <DollarSign className="w-5 h-5" />, color: 'bg-cosmic-yellow' },
    { label: 'Saldo (IDR)', value: backendStats.balance, icon: <Wallet className="w-5 h-5" />, color: 'bg-purple-500' },
  ];

  const recentSales = backendStats.recentSales;

  const copyLink = () => {
    const affiliateId = affiliateData.affiliateData?.affiliate_id || affiliateData.affiliateId;
    const link = `${window.location.origin}/?ref=${affiliateId}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] text-forest-dark font-sans p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 bg-white p-8 rounded-[2.5rem] shadow-xl border border-white">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-forest-dark flex items-center justify-center text-cosmic-yellow">
                <Recycle className="w-6 h-6" />
              </div>
              <h1 className="text-3xl font-black tracking-tighter">Dashboard <span className="text-forest-green">Partner</span></h1>
            </div>
            <p className="text-sm font-bold text-forest-dark/40 uppercase tracking-widest pl-1">Selamat datang kembali, {affiliateData.name}!</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <button 
              onClick={() => window.open('https://web.mayar.id/sign-in', '_blank')}
              className="flex-1 md:flex-none px-6 py-4 bg-forest-dark text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-forest-green transition-all flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" /> Mayar Portal
            </button>
            <button className="flex-1 md:flex-none px-6 py-4 bg-cosmic-yellow text-forest-dark rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-cosmic-yellow/20">
              <Wallet className="w-4 h-4" /> Tarik Saldo
            </button>
          </div>
        </header>

        {/* Affiliate Link Card */}
        <section className="bg-forest-dark text-white p-8 md:p-12 rounded-[3rem] shadow-2xl mb-10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cosmic-yellow/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] group-hover:scale-110 transition-transform duration-700"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cosmic-yellow text-[10px] font-black uppercase tracking-widest mb-4">
                <ExternalLink className="w-3 h-3" /> Link Afiliasi Anda
              </div>
              <h2 className="text-3xl md:text-4xl font-black mb-6 leading-tight tracking-tight">Satu link untuk mengubah segalanya.</h2>
              <p className="text-white/50 font-medium text-lg leading-relaxed mb-8">
                Gunakan link unik ini di Bio Instagram, TikTok, atau Group WA Anda. Setiap orang yang klik dan beli, komisi Rp 75.000 masuk ke kantong Anda.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-3 block ml-1">Unique Tracking URL</label>
                <div className="flex gap-3">
                  <div className="flex-1 bg-black/20 rounded-xl p-4 font-mono text-sm text-cosmic-yellow truncate border border-white/5">
                    {window.location.origin}/?ref={affiliateData.affiliateId}
                  </div>
                  <button 
                    onClick={copyLink}
                    className={`shrink-0 w-14 h-14 rounded-xl flex items-center justify-center transition-all ${copied ? 'bg-forest-green' : 'bg-cosmic-yellow text-forest-dark hover:bg-white hover:scale-105'}`}
                  >
                    {copied ? <CheckCircle2 className="w-6 h-6 text-white" /> : <Copy className="w-6 h-6" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4 px-6 py-4 bg-white/5 rounded-2xl border border-white/5">
                <ShieldCheck className="w-5 h-5 text-forest-green shrink-0" />
                <p className="text-xs font-bold text-white/40">Sistem Pembayaran: <span className="text-cosmic-yellow underline decoration-white/20">Mayar Payment Network</span> (Verified)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-white"
            >
              <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-black/5`}>
                {stat.icon}
              </div>
              <p className="text-xs font-black text-forest-dark/40 uppercase tracking-widest mb-1">{stat.label}</p>
              <h4 className="text-3xl font-black tracking-tighter">{stat.value}</h4>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Sales History */}
          <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 shadow-xl border border-white">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
                <Package className="text-forest-green w-6 h-6" /> Penjualan Terbaru
              </h3>
              <button className="text-xs font-black uppercase tracking-widest text-forest-dark/30 hover:text-forest-green underline underline-offset-4">Lihat Semua</button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-forest-dark/5">
                    <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-forest-dark/30">Order ID</th>
                    <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-forest-dark/30">Waktu</th>
                    <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-forest-dark/30">Nominal</th>
                    <th className="pb-6 text-[10px] font-black uppercase tracking-widest text-forest-dark/30 text-right">Komisi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-dark/5">
                  {recentSales.map((sale, i) => (
                    <tr key={i} className="group hover:bg-forest-dark/5 transition-colors">
                      <td className="py-6 font-mono text-sm font-bold text-forest-dark/40">{sale.id}</td>
                      <td className="py-6 flex items-center gap-2">
                        <Clock className="w-3 h-3 text-forest-dark/20" />
                        <span className="text-sm font-bold text-forest-dark/60">{sale.date}</span>
                      </td>
                      <td className="py-6">
                        <span className="text-sm font-black">{sale.amount}</span>
                      </td>
                      <td className="py-6 text-right">
                        <span className="inline-block px-3 py-1 bg-forest-green/10 text-forest-green rounded-lg text-sm font-black">
                          {sale.commission}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions / Tips */}
          <div className="space-y-6">
            <div className="bg-cosmic-yellow/20 border border-cosmic-yellow rounded-[2.5rem] p-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500">
                <Zap className="w-20 h-20 text-cosmic-yellow fill-cosmic-yellow" />
              </div>
              <h3 className="text-xl font-black mb-4 tracking-tight">Tips Cepat: Hook TikTok</h3>
              <p className="text-sm font-bold text-forest-dark/60 leading-relaxed mb-6">
                "Video edukasi tentang bau sampah dapur cenderung viral 3x lebih cepat. Gunakan hook: 'Dapur kamu bau? Jangan beli pewangi dulu...'"
              </p>
              <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-forest-dark hover:gap-4 transition-all">
                Salin Script <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-white flex items-center gap-6">
              <div className="w-20 h-20 rounded-full border-4 border-forest-green/20 p-1 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-forest-green flex items-center justify-center text-white font-black">
                  42%
                </div>
              </div>
              <div>
                <p className="text-xs font-black text-forest-dark/30 uppercase tracking-widest mb-1">Target Monthly</p>
                <h4 className="text-lg font-black tracking-tight">Menuju Rp 15 Juta</h4>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={onBack}
          className="text-[10px] font-black uppercase tracking-[0.5em] text-forest-dark/20 hover:text-forest-green transition-colors w-full text-center py-10"
        >
          LOGOUT & KEMBALI
        </button>
      </div>
    </div>
  );
};
