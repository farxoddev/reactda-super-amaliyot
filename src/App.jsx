import React, { useState } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  const [darkMode, setDarkMode] = useState(true); // Premium Tungi Rejim Default
  const [activeTab, setActiveTab] = useState('ALL');
  const [emailSent, setEmailSent] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  // Dunyo standarti darajasidagi loyihalar arxivi
  const bentoProjects = [
    {
      id: 1,
      tag: "SAAS / AI",
      title: "CEREBRUM COGNITIVE CORE",
      desc: "Neyrotarmoqlar tahlili uchun mo'ljallangan, yuqori kadr chastotali (60fps) shaffof analitika interfeysi.",
      image: "./ss.png",
      tech: ["React", "Tailwind CSS", "TypeScript", "ECharts"],
      gridClass: "md:col-span-2 md:row-span-2",
      link: "https://github.com"
    },
    {
      id: 2,
      tag: "E-COMMERCE v3",
      title: "NEXUS LUXURY ENGINE",
      desc: "Algoritmik filtrlash va lahzali to'lov mexanizmiga ega premium 3D onlayn brend do'koni.",
      image: "./image.jpg",
      tech: ["Next.js", "Tailwind", "Zustand"],
      gridClass: "md:col-span-1 md:row-span-1",
      link: "https://github.com"
    },
    {
      id: 3,
      tag: "WEB3 / CRYPTO",
      title: "QUANTUM WALLET LABS",
      desc: "Kripto aktivlarni vizual manipulyatsiya qiluvchi, asimmetrik kiber-hamyon dashboard paneli.",
      image: "./sss.png",
      tech: ["React", "Tailwind", "Web3.js"],
      gridClass: "md:col-span-1 md:row-span-2",
      link: "https://github.com"
    },
    {
      id: 4,
      tag: "CREATIVE UI",
      title: "METAVERSE HUB CONCEPT",
      desc: "Geymifikatsiya elementlari bilan boyitilgan, noodatiy kinematik animatsiyalarga ega portfolio konsepsiyasi.",
      image: "./ee.webp",
      tech: ["HTML5", "Tailwind", "GSAP Style"],
      gridClass: "md:col-span-2 md:row-span-1",
      link: "https://github.com"
    }
  ];

  const copyToClipboard = () => {
    navigator.clipboard.writeText("farxoddev@gmail.com");
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 3000);
  };

  return (
    <div className={`min-h-screen font-sans select-none tracking-tight transition-colors duration-700 antialiased ${darkMode ? 'bg-[#06070B] text-[#F3F4F6]' : 'bg-[#F9FAFB] text-[#111827]'}`}>
      
      {/* GLOW DECORATIONS (Premium vizual effektlar) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-[-20%] left-[-10%] w-[800px] h-[800px] rounded-full blur-[160px] transition-opacity duration-1000 ${darkMode ? 'bg-indigo-600/10' : 'bg-indigo-400/5'}`}></div>
        <div className={`absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[140px] transition-opacity duration-1000 ${darkMode ? 'bg-cyan-600/10' : 'bg-cyan-400/5'}`}></div>
      </div>

      {/* 1. MINIMALIST NAVIGATSIYA */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${darkMode ? 'bg-[#06070B]/70 border-b border-white/5' : 'bg-[#F9FAFB]/70 border-b border-black/5'} backdrop-blur-xl`}>
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <a href="#hero" className="text-xl font-black tracking-widest uppercase">
            FARXODOV<span className="text-indigo-500 text-2xl">.</span>
          </a>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-8 text-xs font-bold tracking-widest text-neutral-400">
              <a href="#about" className={`hover:text-indigo-500 transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>[ PRO_FILE ]</a>
              <a href="#work" className={`hover:text-indigo-500 transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>[ ARTIFACTS ]</a>
              <a href="#contact" className={`hover:text-indigo-500 transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>[ PING_ME ]</a>
            </div>
            
            {/* Dark Mode Custom Switcher */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-12 flex items-center justify-center rounded-2xl border transition-all duration-300 ${darkMode ? 'bg-neutral-900 border-white/10 text-yellow-400 hover:border-white/20' : 'bg-white border-black/10 text-neutral-800 hover:border-black/20 shadow-sm'}`}
            >
              {darkMode ? <i className="fa-solid fa-sun text-md"></i> : <i className="fa-solid fa-moon text-md"></i>}
            </button>
          </div>
        </div>
      </nav>

      {/* 2. KINETIC HERO SECTION */}
      <section id="hero" className="pt-44 pb-24 px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className={`inline-flex items-center gap-2.5 px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] uppercase rounded-full border ${darkMode ? 'bg-white/5 border-white/10 text-indigo-400' : 'bg-black/5 border-black/10 text-indigo-600'}`}>
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span> ARCHITECTING THE FUTURE WEB
            </div>
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-[0.95]">
              ZAMONAVIY <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-500 to-cyan-400 font-extrabold">KOD MUHENDISLIGI.</span>
            </h1>
            <p className={`text-base md:text-lg tracking-normal font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
              Men andozali, zerikarli va takrorlanuvchi dizaynlarga qarshiman. React va Tailwind ekotizimida yuqori arxitektura, daxshatli tezlik va mukammal vizual geometriyani birlashtiraman.
            </p>
            <div className="pt-4 flex flex-wrap gap-4 justify-center lg:justify-start">
              <a href="#work" className="px-8 py-4.5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-indigo-600/20 text-center w-full sm:w-auto text-xs tracking-wider uppercase">
                Loyihalarni Ko'rish <i className="fa-solid fa-arrow-down-long ml-2 text-xs"></i>
              </a>
            </div>
          </div>

          {/* Dunyo Darajasidagi Vizual Maskali Rasm */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className={`absolute -inset-4 bg-gradient-to-tr from-indigo-600 to-cyan-500 rounded-[3rem] blur-2xl opacity-20 animate-pulse`}></div>
            
            {/* O'zgacha burchak va noodatiy qatlamli rasm strukturasi */}
            <div className={`relative w-80 h-80 sm:w-[400px] sm:h-[400px] overflow-hidden p-3 border transition-all duration-500 hover:rotate-1 ${darkMode ? 'bg-neutral-900/60 border-white/10 rounded-[2.5rem]' : 'bg-white border-black/10 rounded-[2.5rem] shadow-xl'}`}>
              <div className="w-full h-full overflow-hidden rounded-[2rem] bg-neutral-950 relative group">
                <img 
                  src="./photo_2026-05-19_22-43-58.jpg" 
                  alt="Farxodov Portfolio" 
                  className="w-full h-full object-cover filter grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white font-bold text-xs tracking-widest">
                  <span>[ SYSTEM_ONLINE ]</span>
                  <span>v4.0.2</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. CORE MATRIX (BENTO GRID PREMIUM) */}
      <section id="about" className="py-24 px-8 max-w-7xl mx-auto">
        <div className="mb-12 text-center lg:text-left">
          <h2 className="text-3xl font-black tracking-tight uppercase">SYSTEM_OVERVIEW</h2>
          <div className="w-12 h-1 bg-indigo-500 rounded-full mt-3 mx-auto lg:mx-0"></div>
        </div>

        {/* BENTO GRID MATRIX MASTERPIECE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[160px]">
          
          {/* Katak 1: Haqida qisqacha (Katta Blok) */}
          <div className={`md:col-span-2 md:row-span-2 p-8 border rounded-[2rem] flex flex-col justify-between transition-all duration-300 hover:border-indigo-500/50 ${darkMode ? 'bg-neutral-900/30 border-white/5' : 'bg-white border-black/5 shadow-sm'}`}>
            <div className="space-y-4">
              <span className="text-[10px] font-black text-indigo-500 tracking-widest uppercase">// STACK METRICS</span>
              <h3 className="text-2xl font-black tracking-tight">KOD VA DIZAYN MUTANASIBLIGI</h3>
              <p className={`text-sm font-medium leading-relaxed tracking-normal normal-case ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                Mening asosiy qobiliyatim — biznesingiz yoki g'oyangiz talab qiladigan murakkab logikani eng chiroyli, tushunarli va chaqmoqdek tez ishlaydigan foydalanuvchi interfeysiga o'girib berishdir. Har bir yozgan qator kodim W3C va SEO qoidalariga to'liq javob beradi.
              </p>
            </div>
            <div className="flex gap-6 text-xs font-bold text-neutral-400 tracking-widest">
              <div>[ EXP: 2+ YEARS ]</div>
              <div>[ STATUS: READY_TO_HIRE ]</div>
            </div>
          </div>

          {/* Katak 2: Statistika (Kichik Blok) */}
          <div className={`md:col-span-1 md:row-span-1 p-6 border rounded-[2rem] flex flex-col justify-between transition-all duration-300 ${darkMode ? 'bg-indigo-950/20 border-indigo-500/20 text-indigo-400' : 'bg-indigo-50 border-indigo-100 text-indigo-600'}`}>
            <span className="text-[9px] font-black tracking-widest uppercase">COMPLETED</span>
            <div className="flex items-baseline gap-2">
              <h4 className="text-4xl font-black leading-none">15+</h4>
              <span className="text-xs font-bold">REAL PROJECTS</span>
            </div>
          </div>

          {/* Katak 3: One-Click Email Copy (Interaktiv innovatsion blok) */}
          <div onClick={copyToClipboard} className={`md:col-span-1 md:row-span-1 p-6 border rounded-[2rem] flex flex-col justify-between cursor-pointer transition-all duration-300 group ${darkMode ? 'bg-neutral-900/50 border-white/5 hover:border-cyan-500/40' : 'bg-white border-black/5 hover:border-cyan-500 shadow-sm'}`}>
            <div className="flex items-center justify-between w-full">
              <span className="text-[9px] font-black text-neutral-400 tracking-widest uppercase">QUICK CONNECT</span>
              <i className="fa-solid fa-copy text-xs text-neutral-500 group-hover:text-cyan-400 transition-colors"></i>
            </div>
            <div>
              <h4 className="text-sm font-black tracking-normal lowercase text-neutral-300 group-hover:text-white transition-colors">farxoddev@gmail.com</h4>
              <p className="text-[10px] font-bold text-cyan-400 mt-1">{copiedText ? "[ NUSXALANDI! ]" : "[ POCHTANKINGIZNI NUSXALASH ]"}</p>
            </div>
          </div>

          {/* Katak 4: Texnologik Arsenali (Uzun Blok) */}
          <div className={`md:col-span-3 md:row-span-1 p-6 border rounded-[2rem] flex flex-col justify-between transition-all duration-300 ${darkMode ? 'bg-neutral-900/20 border-white/5' : 'bg-white border-black/5 shadow-sm'}`}>
            <span className="text-[10px] font-black text-neutral-400 tracking-widest uppercase">// ENGINE ARSENAL</span>
            <div className="flex flex-wrap gap-3 mt-2">
              {["React.js", "Tailwind CSS v4", "Next.js Architecture", "TypeScript Core", "Zustand State", "RESTful API Flow", "Git Lab Operations"].map((tech, i) => (
                <span key={i} className={`text-[10px] font-bold px-4 py-2 border rounded-xl flex items-center gap-1.5 transition-all ${darkMode ? 'bg-neutral-900 border-white/5 text-neutral-300 hover:border-indigo-500/40' : 'bg-neutral-50 border-black/5 text-neutral-700 hover:border-indigo-500'}`}>
                  <i className="fa-solid fa-microchip text-[9px] text-indigo-500"></i> {tech}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. PREMIUM ARTIFACTS (LOYIHALAR BENTO GRID GALEREYASI) */}
      <section id="work" className="py-24 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-black tracking-tight uppercase">CURATED_GALLERY</h2>
            <p className={`text-xs font-semibold mt-2 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>Siz o'ylagan eng yuqori talablarga javob beradigan eng sara dasturlar ro'yxati</p>
          </div>
        </div>

        {/* ASIMMETRIK HIGH-END GRID MATRIX */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-auto">
          {bentoProjects.map((project) => (
            <div key={project.id} className={`${project.gridClass} group border rounded-[2.5rem] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 ${darkMode ? 'bg-[#0E1017] border-white/5 hover:border-indigo-500/40 hover:shadow-[0_0_50px_rgba(99,102,241,0.1)]' : 'bg-white border-black/5 hover:shadow-2xl'}`}>
              
              {/* Rasm qismi - bento mukammal adaptiv ko'rinish */}
              <div className="p-3 w-full aspect-[16/10] overflow-hidden relative">
                <div className="w-full h-full overflow-hidden rounded-[1.8rem] relative bg-neutral-900">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition duration-700 filter grayscale group-hover:grayscale-0"
                  />
                  <div className={`absolute top-4 left-4 px-3 py-1 text-[9px] font-black border rounded-lg ${darkMode ? 'bg-neutral-950 border-white/10 text-indigo-400' : 'bg-white border-black/10 text-indigo-600 shadow-sm'}`}>
                    {project.tag}
                  </div>
                </div>
              </div>

              {/* Kontent qismi */}
              <div className="p-8 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-xl font-black tracking-tight">{project.title}</h3>
                  <p className={`text-xs font-medium leading-relaxed normal-case ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>{project.desc}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tech.map(t => (
                    <span key={t} className={`text-[8px] font-bold px-2 py-0.5 rounded border ${darkMode ? 'border-white/5 bg-neutral-900 text-neutral-400' : 'bg-neutral-100 text-neutral-600 border-black/5'}`}>{t}</span>
                  ))}
                </div>

                <div className="flex items-center gap-6 pt-6 border-t border-dashed border-neutral-800/60 mt-4">
                  <a href={project.link} target="_blank" rel="noreferrer" className="text-xs font-bold text-indigo-500 hover:text-indigo-400 flex items-center gap-1.5 transition-colors">
                    <i className="fa-brands fa-github text-sm"></i> SOURCE_CODE
                  </a>
                  <a href="#" className={`text-xs font-bold flex items-center gap-1.5 transition-colors ${darkMode ? 'text-neutral-400 hover:text-white' : 'text-neutral-600 hover:text-neutral-900'}`}>
                    <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i> PRODUCTION_LIVE
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 5. MINIMALIST ENCRYPTED ALOQA BO'LIMI */}
      <section id="contact" className={`py-24 px-8 border-t ${darkMode ? 'bg-neutral-950/20 border-white/5' : 'bg-white border-black/5'}`}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <h2 className="text-3xl font-black tracking-tight uppercase">INITIATE_CONTACT</h2>
            <p className={`text-xs font-medium ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
              Kompaniyangiz, startapingiz yoki yangi g'oyalaringiz uchun kod bazasini noldan qurishga tayyorman.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Ma'lumotlar bloki */}
            <div className="space-y-4">
              <a href="https://t.me" target="_blank" rel="noreferrer" className={`p-5 border rounded-2xl flex items-center gap-4 transition-all ${darkMode ? 'bg-neutral-900/50 border-white/5 hover:border-indigo-500/40' : 'bg-neutral-50 border-black/5 hover:border-indigo-500 shadow-sm'}`}>
                <div className="text-xl text-indigo-500"><i className="fa-brands fa-telegram"></i></div>
                <div>
                  <span className="text-[9px] font-black text-neutral-400">TELEGRAM DIRECT</span>
                  <p className="font-bold text-xs text-indigo-400 mt-0.5">@elyorbek_fusername</p>
                </div>
              </a>
              <div className={`p-5 border rounded-2xl flex items-center gap-4 ${darkMode ? 'bg-neutral-900/50 border-white/5' : 'bg-neutral-50 border-black/5'}`}>
                <div className="text-xl text-indigo-500"><i className="fa-solid fa-satellite-dish"></i></div>
                <div>
                  <span className="text-[9px] font-black text-neutral-400">CURRENT REGION</span>
                  <p className="font-bold text-xs mt-0.5">UZBEKISTAN, XORAZM</p>
                </div>
              </div>
            </div>

            {/* Premium Minimal Forma */}
            <form onSubmit={(e) => { e.preventDefault(); setEmailSent(true); setTimeout(() => setEmailSent(false), 4000); }} className="md:col-span-2 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="ISMINGIZ / KOMPANIYA NOMI" 
                  required 
                  className={`w-full px-5 py-4 border rounded-2xl focus:outline-none focus:border-indigo-500 text-xs font-bold transition-all ${darkMode ? 'bg-neutral-900 border-white/5 text-white' : 'bg-white border-black/10 text-neutral-900'}`} 
                />
                <input 
                  type="email" 
                  placeholder="ALOQA EMAIL MANZILI" 
                  required 
                  className={`w-full px-5 py-4 border rounded-2xl focus:outline-none focus:border-indigo-500 text-xs font-bold transition-all ${darkMode ? 'bg-neutral-900 border-white/5 text-white' : 'bg-white border-black/10 text-neutral-900'}`} 
                />
              </div>
              <textarea 
                placeholder="LOYAHA MAQSADI VA KOD VA MANZILI HAQIDA..." 
                rows="4" 
                required 
                className={`w-full px-5 py-4 border rounded-2xl focus:outline-none focus:border-indigo-500 text-xs font-bold transition-all ${darkMode ? 'bg-neutral-900 border-white/5 text-white' : 'bg-white border-black/10 text-neutral-900'}`}
              ></textarea>
              
              <button type="submit" className="w-full py-4.5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-transform active:scale-[0.99] text-xs tracking-wider uppercase shadow-xl shadow-indigo-600/10">
                Xabarni Tizimga Yuborish <i className="fa-solid fa-paper-plane ml-1 text-xs"></i>
              </button>
            </form>
          </div>

          {emailSent && (
            <div className="mt-6 p-4 border border-indigo-500 text-indigo-400 text-xs font-bold text-center bg-indigo-950/20 rounded-2xl">
              ✓ ENCRYPTION SUCCESS: XABAR MUVAFFAQIYATLI SHIFRLANDI VA YUBORILDI.
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`py-10 text-center border-t text-[10px] font-bold tracking-widest ${darkMode ? 'bg-[#06070B] border-white/5 text-neutral-600' : 'bg-white border-black/5 text-neutral-400'}`}>
        <p>MATRIX_NODE_v4 // &copy; {new Date().getFullYear()} FARXODOV. ARCHITECTED TO IMPRESS.</p>
      </footer>

    </div>
  );
}

export default App;
