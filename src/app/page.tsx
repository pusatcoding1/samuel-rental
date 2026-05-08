"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Clock, 
  Star,
  Zap,
  ArrowRight,
  Menu,
  ChevronRight,
  CheckCircle2,
  MapPin,
  Mail,
  AlertCircle,
  X
} from 'lucide-react';

// Komponen Logo WhatsApp
const WhatsappIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

export default function SamuelRental() {
  const [seksiAktif, setSeksiAktif] = useState('beranda');
  
  // State untuk Mobile Menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // State untuk Custom Alert
  const [alertMsg, setAlertMsg] = useState('');

  // State untuk Form Kontak
  const [formData, setFormData] = useState({
    namaDepan: '',
    namaBelakang: '',
    email: '',
    hp: '',
    pesan: ''
  });

  // Mengaktifkan Smooth Scrolling dan Scroll Spy
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    const handleScroll = () => {
      const sections = ['beranda', 'tentang', 'armada', 'harga', 'fitur', 'kontak'];
      const scrollPosition = window.scrollY + 250; 
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setSeksiAktif(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Update Data Mobil sesuai file di folder public/mobil
  const dataMobil = [
    { name: "Mitsubishi Pajero Sport", price: "Rp 650.000", type: "SUV Tangguh", img: "/mobil/pajerosport.jpg" },
    { name: "Toyota Fortuner", price: "Rp 600.000", type: "SUV Premium", img: "/mobil/fortuner.jpg" },
    { name: "Toyota Kijang Innova Reborn", price: "Rp 400.000", type: "MPV Keluarga", img: "/mobil/inova.jpg" },
    { name: "Toyota Avanza", price: "Rp 300.000", type: "MPV Standar", img: "/mobil/avanza.jpg" },
    { name: "Mitsubishi Xpander", price: "Rp 350.000", type: "MPV Modern", img: "/mobil/xpander.jpg" },
    { name: "Daihatsu Xenia", price: "Rp 300.000", type: "MPV Standar", img: "/mobil/xenia.jpg" },
    { name: "Toyota HiAce", price: "Rp 800.000", type: "Minibus Komersil", img: "/mobil/hiace.jpg" },
    { name: "Toyota Calya", price: "Rp 250.000", type: "LCGC Ekonomis", img: "/mobil/calya.jpg" },
    { name: "Honda Brio", price: "Rp 250.000", type: "LCGC Ekonomis", img: "/mobil/brio.jpg" },
  ];

  // Fungsi Kirim ke WA Otomatis dengan Custom Alert
  const handleKirimPesan = () => {
    const { namaDepan, namaBelakang, email, hp, pesan } = formData;
    if(!namaDepan || !hp || !pesan) {
      setAlertMsg("Mohon lengkapi Nama Depan, Nomor HP, dan Pesan Anda terlebih dahulu sebelum mengirim.");
      return;
    }
    const teksWA = `Halo Samuel Rental,\n\nSaya ingin bertanya mengenai layanan Anda.\n\n*Nama:* ${namaDepan} ${namaBelakang}\n*Email:* ${email}\n*No HP:* ${hp}\n*Pesan:* ${pesan}`;
    const linkWA = `https://wa.me/6285766393692?text=${encodeURIComponent(teksWA)}`;
    window.open(linkWA, '_blank');
  };

  const NavLink = ({ href, targetId, text, onClick }: { href: string, targetId: string, text: string, onClick?: () => void }) => {
    const isAktif = seksiAktif === targetId;
    return (
      <a href={href} onClick={onClick} className={`text-[15px] font-bold transition-all duration-300 ${isAktif ? 'text-blue-600' : 'text-slate-500 hover:text-blue-500'}`}>
        {text}
      </a>
    );
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
      `}} />

      <div suppressHydrationWarning className="min-h-screen bg-[#F8FAFC] font-jakarta text-slate-900 selection:bg-blue-600 selection:text-white relative overflow-x-hidden">
        
        {/* --- CUSTOM ALERT MODAL --- */}
        <AnimatePresence>
          {alertMsg && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm px-4"
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }} 
                animate={{ scale: 1, opacity: 1, y: 0 }} 
                exit={{ scale: 0.9, opacity: 0, y: 20 }} 
                className="bg-white rounded-[2rem] p-8 max-w-sm w-full text-center shadow-2xl border border-slate-100"
              >
                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-5">
                  <AlertCircle size={32} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-3">Informasi Belum Lengkap</h3>
                <p className="text-slate-500 font-medium mb-8 text-sm leading-relaxed">{alertMsg}</p>
                <button 
                  suppressHydrationWarning
                  onClick={() => setAlertMsg('')} 
                  className="bg-slate-900 text-white px-8 py-3.5 rounded-xl font-bold w-full hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
                >
                  Saya Mengerti
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dekorasi Cahaya Biru */}
        <div className="absolute top-0 left-0 w-full h-[800px] bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.12),transparent_50%)] pointer-events-none"></div>
        <div className="absolute top-[40%] right-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.06),transparent_50%)] pointer-events-none"></div>

        {/* --- FLOATING WHATSAPP ADMIN 1 & 2 --- */}
        <div className="fixed right-6 bottom-8 z-50 flex flex-col gap-3 items-end">
          <a href="https://wa.me/6285766393692?text=Halo%20Admin%20Samuel%20Rental%2C%20saya%20ingin%20bertanya%20mengenai%20layanan%20sewa%20mobilnya." target="_blank" className="group flex items-center gap-3 bg-white/90 backdrop-blur-md p-1.5 pr-5 rounded-full shadow-[0_8px_30px_rgba(37,99,235,0.15)] border border-blue-50 hover:scale-105 transition-all duration-300">
            <div className="bg-[#25D366] p-2.5 rounded-full text-white shadow-lg shadow-green-500/30 group-hover:animate-pulse">
              <WhatsappIcon size={18} />
            </div>
            <span className="font-bold text-[13px] tracking-wide text-slate-800 uppercase">Admin 1</span>
          </a>
          <a href="https://wa.me/6285766393692?text=Halo%20Admin%20Samuel%20Rental%2C%20saya%20ingin%20bertanya%20mengenai%20layanan%20sewa%20mobilnya." target="_blank" className="group flex items-center gap-3 bg-white/90 backdrop-blur-md p-1.5 pr-5 rounded-full shadow-[0_8px_30px_rgba(37,99,235,0.15)] border border-blue-50 hover:scale-105 transition-all duration-300">
            <div className="bg-[#25D366] p-2.5 rounded-full text-white shadow-lg shadow-green-500/30 group-hover:animate-pulse">
              <WhatsappIcon size={18} />
            </div>
            <span className="font-bold text-[13px] tracking-wide text-slate-800 uppercase">Admin 2</span>
          </a>
        </div>

        {/* --- NAVBAR --- */}
        <nav className="fixed w-full z-40 bg-white/70 backdrop-blur-xl border-b border-white/50 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <a href="#beranda" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold text-sm">S</div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">Samuel<span className="text-blue-600">Rental</span></span>
            </a>
            <div className="hidden md:flex items-center gap-8">
              <NavLink href="#beranda" targetId="beranda" text="Beranda" />
              <NavLink href="#tentang" targetId="tentang" text="Tentang Kami" />
              <NavLink href="#armada" targetId="armada" text="Armada" />
              <NavLink href="#harga" targetId="harga" text="Daftar Harga" />
              <NavLink href="#fitur" targetId="fitur" text="Fitur" />
              <NavLink href="#kontak" targetId="kontak" text="Kontak" />
            </div>
            <a href="#armada" className="hidden md:flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold text-[14px] hover:bg-blue-600 transition-all">
              Reservasi <ArrowRight size={16}/>
            </a>
            
            {/* Tombol Hamburger Mobile */}
            <button 
              suppressHydrationWarning
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="md:hidden text-slate-900 focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={28}/> : <Menu size={28}/>}
            </button>
          </div>

          {/* --- MOBILE MENU DROPDOWN --- */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden overflow-hidden mt-4 -mx-6 bg-white/95 backdrop-blur-2xl border-t border-slate-100 shadow-2xl"
              >
                <div className="flex flex-col gap-5 px-8 py-8">
                  <NavLink href="#beranda" targetId="beranda" text="Beranda" onClick={() => setTimeout(() => setIsMobileMenuOpen(false), 1500)} />
                  <NavLink href="#tentang" targetId="tentang" text="Tentang Kami" onClick={() => setTimeout(() => setIsMobileMenuOpen(false), 1500)} />
                  <NavLink href="#armada" targetId="armada" text="Armada" onClick={() => setTimeout(() => setIsMobileMenuOpen(false), 1500)} />
                  <NavLink href="#harga" targetId="harga" text="Daftar Harga" onClick={() => setTimeout(() => setIsMobileMenuOpen(false), 1500)} />
                  <NavLink href="#fitur" targetId="fitur" text="Fitur" onClick={() => setTimeout(() => setIsMobileMenuOpen(false), 1500)} />
                  <NavLink href="#kontak" targetId="kontak" text="Kontak" onClick={() => setTimeout(() => setIsMobileMenuOpen(false), 1500)} />
                  
                  <div className="border-t border-slate-100 pt-4 mt-2">
                    <a href="#armada" onClick={() => setTimeout(() => setIsMobileMenuOpen(false), 150)} className="flex items-center justify-center gap-2 w-full bg-slate-900 text-white px-6 py-3.5 rounded-xl font-bold text-[14px] hover:bg-blue-600 transition-all">
                      Reservasi Sekarang <ArrowRight size={16}/>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* --- HERO SECTION --- */}
        <section id="beranda" className="pt-40 pb-20 px-6 relative z-10 min-h-[90vh] flex items-center">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center w-full">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h1 className="text-6xl md:text-[5.5rem] font-extrabold leading-[0.95] tracking-tighter mb-6 text-slate-900 flex flex-col items-start">
                <span>Samuel</span>
                <span className="ml-16 md:ml-28 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  Rental
                </span>
              </h1>
              <p className="text-slate-500 text-lg max-w-lg mb-10 font-medium leading-relaxed">
                Hadir memberikan layanan rental mobil yang nyaman, aman, dan terpercaya untuk menemani setiap perjalanan Anda. Dengan armada berkualitas dan pelayanan profesional, kami siap melayani kebutuhan perjalanan wisata, bisnis, keluarga, hingga perjalanan luar kota selama 24 jam penuh.
              </p>
              <a href="#armada" className="inline-flex items-center gap-3 bg-slate-900 text-white px-9 py-4 rounded-full font-bold text-sm hover:bg-blue-600 shadow-xl shadow-slate-900/10 hover:shadow-blue-500/30 transition-all duration-300">
                Lihat Koleksi <ArrowRight size={18}/>
              </a>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="relative">
              <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-40 -z-10"></div>
              {/* Gambar Hero Pajero Putih yang sudah diarahkan ke file lokal */}
              <img src="/mobil/pajerosport.jpg" alt="Pajero Sport Putih" className="w-full drop-shadow-2xl scale-110 rounded-3xl" />
            </motion.div>
          </div>
        </section>

        {/* --- TENTANG KAMI --- */}
        <section id="tentang" className="pt-26 pb-20 px-4 md:px-8 relative z-10">
          <div className="w-full mx-auto bg-white rounded-[3rem] p-8 md:p-16 border border-slate-100 shadow-[0_15px_50px_-15px_rgba(15,23,42,0.04)] flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            <div className="flex-1 relative w-full">
               <div className="absolute -top-4 -left-4 w-32 h-32 bg-blue-100 rounded-full blur-[40px] -z-10"></div>
               <img src="/mobil/fortuner.jpg" alt="Tentang" className="w-full h-[350px] md:h-[450px] object-cover rounded-[2.5rem] shadow-xl" />
               <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-6 rounded-3xl shadow-2xl flex items-center gap-5 border-[5px] border-white">
                 <ShieldCheck size={36} className="text-blue-400" />
                 <div><p className="text-3xl font-black">5+ Tahun</p><p className="text-[11px] font-bold uppercase text-slate-400 tracking-widest mt-1">Pengalaman</p></div>
               </div>
            </div>
            <div className="flex-1">
              <h2 className="text-4xl md:text-[3.2rem] font-extrabold tracking-tighter mb-8 leading-tight">Standar Baru <br/>Rental Premium.</h2>
              <p className="text-slate-500 text-lg mb-10 font-medium leading-relaxed max-w-xl">
                Samuel Rental hadir untuk memberikan kenyamanan bintang lima. Kami bukan sekadar penyedia transportasi, melainkan mitra eksklusif yang menjamin prestise, keamanan, dan privasi Anda dalam setiap perjalanan.
              </p>
              <ul className="space-y-5 mb-8">
                {['Armada terawat secara berkala di dealer resmi', 'Sopir bersertifikat, profesional, dan berpengalaman', 'Harga sangat transparan tanpa biaya tersembunyi'].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 font-bold text-slate-700 text-base"><CheckCircle2 size={24} className="text-blue-500 shrink-0"/> {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* --- ARMADA (Tanpa Filter Button) --- */}
        <section id="armada" className="pt-26 pb-10 px-6 text-center relative z-10">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-16">Armada Kendaraan Kami</h2>
            
            <div className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left content-start items-start relative w-full">
                {dataMobil.map((car, i) => (
                  <div 
                    key={car.name} 
                    className="group bg-white rounded-[2rem] p-4 border border-slate-100 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 w-full"
                  >
                    <div className="bg-slate-50 rounded-[1.5rem] overflow-hidden aspect-[4/3] mb-6 relative">
                      <div className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-slate-900 flex items-center gap-1"><Star size={12} className="text-amber-500" fill="currentColor"/><span className="text-[11px] font-black">4.9</span></div>
                      <img src={car.img} alt={car.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="px-2 pb-2">
                      <p className="text-blue-500 text-[10px] font-black uppercase tracking-widest mb-1">{car.type}</p>
                      <h4 className="text-xl font-extrabold mb-4 text-slate-900">{car.name}</h4>
                      <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                        <p className="font-extrabold text-lg text-slate-900">{car.price}<span className="text-[11px] text-slate-400 font-semibold">/hari</span></p>
                        <a href={`https://wa.me/6281234567890?text=Halo Samuel Rental, saya ingin cek ketersediaan ${car.name}`} target="_blank" className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all"><ChevronRight size={20} strokeWidth={2.5}/></a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        </section>

        {/* --- DAFTAR HARGA / PRICELIST SECTION (Desain Modern & Keren) --- */}
        <section id="harga" className="pt-26 pb-24 px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
             
             <div className="text-center mb-12">
               <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6 text-slate-900">Daftar Harga Sewa</h2>
               
               {/* Info Box Teks Rapi & Modern */}
               <div className="inline-flex items-start md:items-center gap-3 bg-blue-50 border border-blue-100 p-4 md:py-3 md:px-5 rounded-2xl max-w-2xl text-left md:text-center mx-auto shadow-sm">
                 <ShieldCheck className="text-blue-600 shrink-0 mt-0.5 md:mt-0" size={24} />
                 <p className="text-slate-600 text-[14px] md:text-[15px] font-medium leading-relaxed">
                   Harga yang tertera adalah transparan. Biaya penambahan supir sudah kami rincikan agar perjalanan Anda lebih tenang tanpa biaya tersembunyi.
                 </p>
               </div>
             </div>
             
             {/* Tabel dengan Header Hitam Eksklusif */}
             <div className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.08)] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-white">
                        <th className="px-8 py-5 font-extrabold text-[15px]">Tipe Kendaraan</th>
                        <th className="px-8 py-5 font-extrabold text-[15px] text-center border-l border-white/10">Lepas Kunci (24 Jam)</th>
                        <th className="px-8 py-5 font-extrabold text-[15px] text-center border-l border-white/10">Dengan Supir (+150k)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { unit: "Honda Brio", hLepas: "Rp 250.000", hSupir: "Rp 400.000" },
                        { unit: "Toyota Calya", hLepas: "Rp 250.000", hSupir: "Rp 400.000" },
                        { unit: "Toyota Avanza", hLepas: "Rp 300.000", hSupir: "Rp 450.000" },
                        { unit: "Daihatsu Xenia", hLepas: "Rp 300.000", hSupir: "Rp 450.000" },
                        { unit: "Mitsubishi Xpander", hLepas: "Rp 350.000", hSupir: "Rp 500.000" },
                        { unit: "Toyota Kijang Innova Reborn", hLepas: "Rp 400.000", hSupir: "Rp 550.000" },
                        { unit: "Toyota Fortuner", hLepas: "Rp 600.000", hSupir: "Rp 750.000" },
                        { unit: "Mitsubishi Pajero Sport", hLepas: "Rp 650.000", hSupir: "Rp 800.000" },
                        { unit: "Toyota HiAce", hLepas: "Rp 800.000", hSupir: "Rp 950.000" },
                      ].map((baris, i) => (
                        <tr key={i} className="hover:bg-blue-50/50 transition-colors group">
                          <td className="px-8 py-5 font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{baris.unit}</td>
                          <td className="px-8 py-5 font-extrabold text-blue-600 text-center bg-slate-50/40">{baris.hLepas}</td>
                          <td className="px-8 py-5 font-extrabold text-slate-900 text-center">{baris.hSupir}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
             </div>
             <p className="text-center text-xs font-bold text-slate-400 mt-8">*Harga dengan supir belum termasuk biaya BBM, Tol, Parkir, dan Makan Supir.</p>
          </div>
        </section>

        {/* --- FITUR --- */}
        <section id="fitur" className="pt-26 pb-24 px-6 bg-white/50 relative z-10">
          <div className="max-w-7xl mx-auto w-full">
             <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-16 text-center">Mengapa Memilih Kami?</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { icon: <Zap size={32}/>, title: "Mesin Prima", text: "Unit dirawat di dealer resmi untuk menjamin performa kendaraan yang maksimal tanpa hambatan." },
                  { icon: <ShieldCheck size={32}/>, title: "Proteksi Penuh", text: "Dukungan asuransi dan tim respons darurat yang siap melayani Anda 24/7 di manapun." },
                  { icon: <Clock size={32}/>, title: "Antar Jemput", text: "Layanan pengantaran dan penjemputan unit secara gratis tepat waktu sesuai lokasi Anda." },
                  { icon: <Star size={32}/>, title: "Kabin Steril", text: "Setiap mobil melewati proses disinfeksi total agar kabin selalu wangi, bersih, dan aman." },
                ].map((fitur, i) => (
                  <div key={i} className="bg-white border border-slate-100 p-8 md:p-10 rounded-[2.5rem] shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col items-center text-center">
                    <div className="w-20 h-20 bg-blue-50 rounded-[1.5rem] flex items-center justify-center text-blue-600 mb-8">{fitur.icon}</div>
                    <h3 className="font-extrabold text-xl text-slate-900 mb-3">{fitur.title}</h3>
                    <p className="font-medium text-sm leading-relaxed text-slate-500">{fitur.text}</p>
                  </div>
                ))}
             </div>
          </div>
        </section>

        {/* --- KONTAK --- */}
        <section id="kontak" className="pt-26 pb-24 px-6 relative z-10 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto w-full">
             <div className="text-center mb-16">
               <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-slate-900">Hubungi Kami</h2>
             </div>
             
             <div className="grid lg:grid-cols-2 gap-16 lg:gap-28 items-start">
                 {/* KOLOM KIRI: Form Pengisian */}
                 <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)]">
                     <h3 className="text-xl font-extrabold mb-6 text-slate-900">Kirim Pesan Cepat</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                         <input suppressHydrationWarning value={formData.namaDepan} onChange={(e)=>setFormData({...formData, namaDepan: e.target.value})} type="text" placeholder="Nama Depan" className="w-full px-4 py-3.5 bg-white rounded-xl border border-slate-200 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-semibold text-slate-800 placeholder-slate-400" />
                         <input suppressHydrationWarning value={formData.namaBelakang} onChange={(e)=>setFormData({...formData, namaBelakang: e.target.value})} type="text" placeholder="Nama Belakang" className="w-full px-4 py-3.5 bg-white rounded-xl border border-slate-200 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-semibold text-slate-800 placeholder-slate-400" />
                         <input suppressHydrationWarning value={formData.email} onChange={(e)=>setFormData({...formData, email: e.target.value})} type="email" placeholder="Alamat Email" className="w-full px-4 py-3.5 bg-white rounded-xl border border-slate-200 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-semibold text-slate-800 placeholder-slate-400" />
                         <input suppressHydrationWarning value={formData.hp} onChange={(e)=>setFormData({...formData, hp: e.target.value})} type="tel" placeholder="Nomor HP / WA" className="w-full px-4 py-3.5 bg-white rounded-xl border border-slate-200 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-semibold text-slate-800 placeholder-slate-400" />
                         <textarea suppressHydrationWarning value={formData.pesan} onChange={(e)=>setFormData({...formData, pesan: e.target.value})} placeholder="Pesan atau pertanyaan Anda..." rows={4} className="col-span-full w-full px-4 py-3.5 bg-white rounded-xl border border-slate-200 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-semibold text-slate-800 placeholder-slate-400 resize-none"></textarea>
                     </div>
                     <button suppressHydrationWarning onClick={handleKirimPesan} className="w-full inline-flex items-center justify-center gap-3 bg-slate-900 text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300">
                        Kirim Via WhatsApp <WhatsappIcon size={16} />
                     </button>
                 </div>

                 {/* KOLOM KANAN: Informasi & Alamat */}
                 <div className="p-2 md:p-4">
                     <h3 className="text-2xl md:text-3xl font-extrabold mb-4 text-slate-900 leading-tight">Kunjungi Kantor Kami</h3>
                     <p className="text-slate-500 mb-8 font-medium leading-relaxed text-sm">
                       Jangan ragu untuk datang langsung ke kantor kami, melihat koleksi mobil, atau sekadar berkonsultasi mengenai kebutuhan transportasi Anda.
                     </p>
                     <div className="space-y-6">
                        <div className="flex gap-5">
                           <div className="w-12 h-12 bg-blue-50 rounded-[1rem] flex items-center justify-center text-blue-600 shrink-0"><MapPin size={20}/></div>
                           <div>
                              <h4 className="font-extrabold text-slate-900 mb-1 text-base">Alamat Lokasi</h4>
                              <p className="text-slate-500 text-[13px] font-medium leading-relaxed">
                                Simpang Tiga,Desa Sinta Dame,<br/>Kec. Silaen, Toba, Sumatera Utara 22384
                              </p>
                           </div>
                        </div>
                        <div className="flex gap-5">
                           <div className="w-12 h-12 bg-blue-50 rounded-[1rem] flex items-center justify-center text-blue-600 shrink-0"><Clock size={20}/></div>
                           <div>
                              <h4 className="font-extrabold text-slate-900 mb-1 text-base">Jam Operasional</h4>
                              <p className="text-slate-500 text-[13px] font-medium leading-relaxed">
                                Senin - Minggu: 08.00 - 22.00 WIB<br/>Layanan Darurat: 24 Jam
                              </p>
                           </div>
                        </div>
                        <div className="flex gap-5">
                           <div className="w-12 h-12 bg-blue-50 rounded-[1rem] flex items-center justify-center text-blue-600 shrink-0"><Mail size={20}/></div>
                           <div>
                              <h4 className="font-extrabold text-slate-900 mb-1 text-base">Email Alternatif</h4>
                              <p className="text-slate-500 text-[13px] font-medium leading-relaxed">
                                booking@samuelrental.com
                              </p>
                           </div>
                        </div>
                     </div>
                 </div>
             </div>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="px-6 py-3 bg-blue-600 border-t border-blue-700">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <p suppressHydrationWarning className="text-xs md:text-[13px] font-bold text-white tracking-wide">
              Copyright © {new Date().getFullYear()} by Samuel Rental | All Rights Reserved.
            </p>
            <a 
              href="#beranda" 
              className="w-8 h-8 md:w-9 md:h-9 bg-white hover:bg-slate-100 text-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 shadow-sm shrink-0 ml-4 mr-15"
              aria-label="Kembali ke atas"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="19" x2="12" y2="5"></line>
                <polyline points="5 12 12 5 19 12"></polyline>
              </svg>
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}