import React from 'react';
import { motion } from 'framer-motion';
import { Menu, Leaf, Droplets, Sparkles, ArrowRight } from 'lucide-react';

// УБРАНЫ ВСЕ ХУКИ И АНИМАЦИОННЫЕ ПЕРЕМЕННЫЕ

const Navbar = () => (
  <nav className="flex justify-between items-center py-6 px-8 md:px-16 max-w-7xl mx-auto z-50 relative">
    <div className="flex items-center gap-2 cursor-pointer">
      <div className="p-2 bg-gradient-to-tr from-yoga-purple to-yoga-teal rounded-full text-white shadow-md">
        <Leaf size={24} fill="currentColor" strokeWidth={1} />
      </div>
      <div className="flex flex-col">
        <span className="font-serif text-xl font-bold text-gray-800 leading-none">Holistic</span>
        <span className="text-xs tracking-widest text-gray-500 uppercase">Yoga Center</span>
      </div>
    </div>
    <div className="hidden md:flex gap-8 text-gray-600 font-medium text-sm tracking-wide">
      {['Home', 'About Us', 'Classes', 'Blog', 'Contact'].map((item) => (
        <a key={item} href="#" className="hover:text-yoga-accent transition-colors">
          {item}
        </a>
      ))}
    </div>
    <button className="md:hidden text-gray-600">
      <Menu size={28} />
    </button>
  </nav>
);

// --- 2. Живой фон (ФИНАЛЬНЫЙ СТАТИЧНЫЙ МАКЕТ) ---
const fluidTransition = {
  duration: 18,
  ease: "easeInOut",
  repeat: Infinity,
  repeatType: "reverse",
};

const morphVariants = {
  start: { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%", x: 0, y: 0, rotate: 0 },
  end: { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%", x: 50, y: -50, rotate: 5 },
};

// --- ФИНАЛЬНАЯ ВЕРСИЯ BackgroundFluid ---
const BackgroundFluid = () => (
  <div className="absolute inset-0 -z-10 overflow-hidden bg-[#FDFBF7]">
    
    <motion.div 
      className="absolute top-[-10%] right-[-10%] w-[70vw] h-[70vw] bg-yoga-purple opacity-90"
      style={{ filter: 'blur(100px)' }}
      variants={morphVariants}
      initial="start"
      animate="end"
      transition={{ ...fluidTransition, duration: 20 }}
    />
    
    <motion.div 
      className="absolute top-[20%] right-[20%] w-[50vw] h-[50vw] bg-yoga-teal opacity-90"
      style={{ filter: 'blur(80px)' }}
      variants={{
        start: { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%", x: 0, y: 0, rotate: 0 },
        end: { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%", x: -40, y: 40, rotate: -5 },
      }}
      initial="start"
      animate="end"
      transition={{ ...fluidTransition, duration: 25, delay: 2 }}
    />

    <motion.div 
      className="absolute top-[10%] left-[-20%] w-[60vw] h-[60vw] bg-yoga-blue opacity-80"
      style={{ filter: 'blur(90px)' }}
      variants={{
        start: { borderRadius: "50% 50% 50% 50% / 50% 50% 50% 50%", x: 0, y: 0 },
        end: { borderRadius: "40% 60% 70% 30% / 50% 50% 60% 40%", x: 50, y: 50 },
      }}
      initial="start"
      animate="end"
      transition={{ ...fluidTransition, duration: 18, delay: 4 }}
    />

    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
         style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}>
    </div>
    <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]"></div>
  </div>
);

const InfoCard = ({ icon: Icon, title, text, bgClass }) => (
  <div // motion.div заменена на обычный div
    className={`relative overflow-hidden rounded-[3rem] p-8 flex items-center justify-between gap-6 w-full md:w-[48%] ${bgClass} backdrop-blur-sm border border-white/50 shadow-sm transition-all`}
  >
     <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/40 rounded-full blur-2xl"></div>
    <div className="z-10 flex flex-col items-start gap-2">
      <h3 className="font-serif text-2xl text-yoga-darkPurple">{title}</h3>
      <p className="text-gray-500 text-sm max-w-[200px] leading-relaxed">{text}</p>
    </div>
    <div className="z-10 p-4 rounded-full border border-gray-400/20 text-gray-600 bg-white/20">
      <Icon size={32} strokeWidth={1} />
    </div>
  </div>
);

function App() {
  return (
    <div className="min-h-screen relative selection:bg-yoga-accent selection:text-white">
      <BackgroundFluid /> 
      
      <Navbar />
      <main className="px-8 md:px-16 max-w-7xl mx-auto mt-12 md:mt-16 lg:mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-[40vh]">
          <div // motion.div заменена на обычный div
            className="flex flex-col gap-6"
          >
            <h1 className="text-5xl md:text-7xl text-yoga-darkPurple leading-[1.1]">
              HOLISTIC <br />
              <span className="italic font-light tracking-wide">WELLNESS</span>
            </h1>
            <p className="text-gray-500 text-lg max-w-md leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Find balance and harmony in your daily life through our specialized yoga practices.
            </p>
            <div className="mt-6 flex items-center gap-8 relative">
              <button className="bg-yoga-accent text-white px-10 py-4 rounded-full shadow-xl shadow-yoga-accent/30 hover:shadow-2xl hover:bg-[#8B83D6] transition-all duration-300 transform hover:-translate-y-1 font-medium tracking-wide flex items-center gap-2 group">
                Start Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
              </button>
              <div className="hidden md:flex flex-col gap-3 absolute -left-16 top-1/2 -translate-y-1/2">
                <div className="w-1.5 h-1.5 bg-gray-800 rounded-full cursor-pointer"></div>
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400"></div>
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400"></div>
              </div>
            </div>
          </div>
        </div>
        <div // motion.div заменена на обычный div
          className="mt-24 pb-20 flex flex-col md:flex-row gap-8 w-full"
        >
          <InfoCard 
            icon={Droplets}
            title="Services"
            text="Our Therapists are here to help you heal."
            bgClass="bg-gradient-to-r from-white/80 to-yoga-teal/40"
          />
          <InfoCard 
            icon={Sparkles}
            title="Upcoming Retreats"
            text="Join us for a transformational experience."
            bgClass="bg-gradient-to-r from-white/80 to-yoga-purple/40"
          />
        </div>
      </main>
    </div>
  );
}

export default App;