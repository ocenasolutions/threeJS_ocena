import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity, useMotionValue } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Reusable Inner Coaster Component Geometry
const CoasterGeometry = ({ className }: { className?: string }) => (
  <div className={cn("relative rounded-full bg-gradient-to-br from-[#4a4a4a] via-[#111] to-[#3a3a3a] border border-white/20 shadow-[inset_0_0_60px_rgba(0,0,0,1)] overflow-hidden flex items-center justify-center w-full h-full", className)}>
    {/* Shiny sweeping overlay (conic gradient) */}
    <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_45deg,transparent_0deg,rgba(255,255,255,0.2)_90deg,transparent_180deg,rgba(255,255,255,0.2)_270deg,transparent_360deg)] mix-blend-screen opacity-70 pointer-events-none" />
    {/* Glossy top highlight */}
    <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
    
    <div className="absolute inset-[4%] rounded-full border border-white/20 z-10 pointer-events-none shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]"></div>
    <div className="absolute inset-[15%] rounded-full border border-[#1a1a1a]"></div>
    
    {/* Core metallic indentation */}
    <div className="w-[55%] h-[55%] rounded-full bg-gradient-to-tl from-[#1a1a1a] to-[#2a2a2a] shadow-[inset_0_10px_30px_rgba(0,0,0,0.9)] border border-black flex items-center justify-center relative">
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_225deg,transparent_0deg,rgba(255,255,255,0.05)_90deg,transparent_180deg,rgba(255,255,255,0.05)_270deg,transparent_360deg)] mix-blend-screen rounded-full pointer-events-none" />
        <div className="w-1/2 h-1/2 rounded-full bg-gradient-to-br from-[#2a2a2a] to-[#0a0a0a] shadow-[inset_0_4px_10px_rgba(0,0,0,0.9),0_2px_4px_rgba(255,255,255,0.1)] border border-black opacity-90 flex flex-col items-center justify-center z-10">
            <span className="text-white/20 text-[10px] md:text-xs font-mono font-bold tracking-widest uppercase pointer-events-none">Lumi</span>
        </div>
    </div>
  </div>
);

const ScrollParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: any[] = [];
    const numParticles = 120;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        baseVx: (Math.random() - 0.5) * 0.5,
        baseVy: (Math.random() - 0.5) * 0.5 - 0.2,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const vel = smoothVelocity.get();
      const docHeight = document.body.scrollHeight || window.innerHeight * 12; 
      const extraVy = -(vel * docHeight) / 50; 

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      for (let p of particles) {
         p.x += p.baseVx;
         p.y += p.baseVy + extraVy;
         
         if (p.x < 0) p.x = canvas.width;
         if (p.x > canvas.width) p.x = 0;
         if (p.y < -100) p.y = canvas.height + 100;
         if (p.y > canvas.height + 100) p.y = -100;

         const speedRatio = Math.min(Math.abs(vel) * 5, 1);
         const distToCenter = Math.sqrt((p.x - cx)**2 + (p.y - cy)**2);
         const centerGlow = Math.max(0, 1 - (distToCenter / (canvas.height*0.5)));
         const currentAlpha = p.alpha + (speedRatio * 0.3) + (centerGlow * 0.2);

         ctx.beginPath();
         if (Math.abs(extraVy) > 1.5) {
            ctx.moveTo(p.x, p.y - extraVy);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(255, 230, 200, ${currentAlpha})`;
            ctx.lineWidth = p.size;
            ctx.lineCap = 'round';
            ctx.stroke();
         } else {
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 230, 200, ${currentAlpha})`;
            ctx.fill();
         }
      }
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [smoothVelocity]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-30 pointer-events-none mix-blend-screen opacity-60" />;
};

// Global Nav with updated text
const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex items-start justify-between px-6 py-6 md:px-10 md:py-8 mix-blend-difference text-white pointer-events-none">
    <div className="flex flex-col">
      <div className="text-2xl md:text-3xl font-bold tracking-widest uppercase leading-none">Lumi</div>
      <div className="text-[10px] md:text-xs font-mono text-[#ffddc1] uppercase tracking-widest mt-2 font-bold opacity-90 drop-shadow-md">
        Product by Ocena Smart Solutions
      </div>
    </div>
    <div className="hidden md:flex gap-8 text-sm font-semibold tracking-wider font-mono">
      <span className="hover:text-gray-300">INTRO</span>
      <span className="hover:text-gray-300">LOCATION</span>
      <span className="hover:text-gray-300">THEORY</span>
    </div>
  </nav>
);

// Section 1: Intro (0 - 0.166)
const IntroHero = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const t1Opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const t1Y = useTransform(scrollYProgress, [0, 0.25], [0, -100]);
  const t2Opacity = useTransform(scrollYProgress, [0.15, 0.3, 0.6], [0, 1, 0]);
  const t2Scale = useTransform(scrollYProgress, [0.15, 0.6], [0.8, 1.2]);

  return (
    <section ref={ref} className="h-[200vh] relative bg-[#0a0a09]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div style={{ opacity: t1Opacity, y: t1Y }} className="absolute left-6 md:left-12 md:w-1/3 z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">ISN'T JUST<br/>A TRACKER.</h1>
          <p className="mt-4 text-lg font-medium text-gray-400 max-w-md">Lumi isn't just a location tracker. It's a precision instrument built with unprecedented AI* capabilities.</p>
        </motion.div>
        
        <motion.div style={{ opacity: t2Opacity, scale: t2Scale }} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
          <h2 className="text-5xl md:text-[10vw] font-bold text-white tracking-tight drop-shadow-2xl whitespace-nowrap">Powered by AI*</h2>
          <p className="mt-2 text-lg md:text-2xl tracking-[0.2em] text-[#ff4d4d] font-bold">LUMI-1</p>
        </motion.div>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 font-mono text-xs tracking-widest flex flex-col items-center animate-pulse">
          <span className="mb-2">↓</span> SCROLL
        </div>
      </div>
    </section>
  );
}

// Section 2: Location Tracking (0.166 - 0.333)
const LocationSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgOpacity = useTransform(scrollYProgress, [0.1, 0.33, 0.66, 0.9], [0, 1, 1, 0]);
  const textScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.8, 1, 1.2]);
  const contentOpacity = useTransform(scrollYProgress, [0.2, 0.33, 0.66, 0.8], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="h-[200vh] relative bg-[#1a1210]">
      <motion.div style={{ opacity: bgOpacity }} className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div style={{ scale: textScale }} className="absolute text-[12vw] font-bold text-[#ffddc1] whitespace-nowrap opacity-[0.03] pointer-events-none">
           find your location
        </motion.div>
        <motion.div style={{ opacity: contentOpacity }} className="relative z-10 px-6 text-center max-w-5xl mx-auto flex flex-col items-center">
           <p className="text-[#ffddc1] font-mono tracking-[0.3em] font-bold text-xs mb-6 uppercase border border-[#ffddc1]/20 px-4 py-2 rounded-full backdrop-blur-sm bg-black/30">
             Omnipresent Tracking
           </p>
           <h3 className="text-white text-4xl md:text-7xl font-bold leading-[1.1] tracking-tight">
             It can find your location<br/>wherever you placed it.
           </h3>
           <p className="mt-6 text-gray-400 text-base md:text-xl font-light max-w-xl">
             Zero setup requirements. Absolute geographic precision.
           </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

// Section 3: Desk Elevate (0.333 - 0.5)
const DeskFeature = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const bgOpacity = useTransform(scrollYProgress, [0.1, 0.33, 0.66, 0.9], [0, 1, 1, 0]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.33, 0.66, 0.8], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="h-[200vh] relative bg-black">
      <motion.div style={{ opacity: bgOpacity }} className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        <motion.div style={{ y: imgY }} className="absolute inset-x-0 -top-[20%] h-[140%] pointer-events-none">
          <img src="https://images.unsplash.com/photo-1497215848520-22c1598007a1?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-30 object-bottom" alt="Desk" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
        </motion.div>
        <motion.div style={{ opacity }} className="relative z-10 px-6 md:px-12 w-full grid md:grid-cols-2">
          <div className="bg-black/60 p-8 md:p-12 backdrop-blur-md border border-white/5 rounded-2xl">
             <h3 className="text-gray-400 font-mono text-xs font-bold tracking-widest mb-4 uppercase">Uncompromised Precision</h3>
             <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase leading-tight">Always In<br/>Sight</h2>
             <p className="text-gray-300 text-base md:text-lg leading-relaxed">
               With our advanced tracking matrix, Lumi doesn't just log a location - it maps a precise geographic picture. Find your items with absolute certainty, anywhere.
             </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// Section 4: Thermo (0.5 - 0.666)
const ThermoFeature = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0.2, 0.33, 0.66, 0.8], [0, 1, 1, 0]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section ref={ref} className="h-[200vh] relative bg-purple-950">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-end">
        <motion.div style={{ y: imgY, opacity }} className="absolute inset-x-0 -top-[15%] h-[130%] pointer-events-none bg-[#000010] overflow-hidden">
          {/* Thermal Heat Map using CSS radial gradients and blurs */}
          <div className="absolute top-[20%] left-[20%] w-[50vw] h-[50vw] bg-blue-800 rounded-full mix-blend-screen filter blur-[100px] opacity-70 animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute top-[35%] left-[35%] w-[40vw] h-[40vw] bg-purple-600 rounded-full mix-blend-screen filter blur-[90px] opacity-80" />
          <div className="absolute top-[40%] left-[45%] w-[35vw] h-[35vw] bg-red-600 rounded-full mix-blend-screen filter blur-[80px] opacity-90 animate-pulse" style={{ animationDuration: '3s', animationDelay: '1s' }} />
          <div className="absolute top-[50%] right-[30%] w-[25vw] h-[25vw] bg-orange-500 rounded-full mix-blend-screen filter blur-[60px] opacity-100" />
          <div className="absolute top-[55%] right-[35%] w-[15vw] h-[15vw] bg-yellow-400 rounded-full mix-blend-screen filter blur-[50px] opacity-100 animate-pulse" style={{ animationDuration: '2s', animationDelay: '0.5s' }} />
          <div className="absolute top-[58%] right-[38%] w-[8vw] h-[8vw] bg-white rounded-full mix-blend-screen filter blur-[30px] opacity-100" />
          
          {/* Grid texture overlay for precision feeling */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNHYtbmgtdmhoem0wLTJIMjR2LTJoMTJ2MnptLTItNEgzNHYyaDNoMnYtMmgtMnptMC0ySDMydjJoMmgtMnYtMmptLTItMkgzMnYtMmgxMjdIMzJ6bTAtMmgtMnYyaDJ2LTJ6bS0yLTJIMjh2MGgydjB6IiBmaWxsPSIjOWM5YzlzIiBmaWxsLW9wYWNpdHk9IjAuMSIvPjwvZz48L3N2Zz4=')] opacity-20 pointer-events-none" />
        </motion.div>
        <motion.div style={{ opacity }} className="relative z-10 px-6 md:px-12 max-w-4xl grid md:grid-cols-2 w-full">
           <div className="md:col-start-2 bg-black/60 p-8 md:p-12 backdrop-blur-xl border border-purple-500/20 rounded-2xl text-right">
             <h3 className="text-purple-400 font-mono text-xs font-bold tracking-widest mb-4 uppercase">Thermodynamic Stability</h3>
             <h2 className="text-3xl md:text-6xl font-bold text-white mb-6 uppercase leading-tight">Handles Extremes</h2>
             <p className="text-purple-200/60 font-mono text-xs tracking-widest">THERMAL DIFFUSION MODEL (TDM)</p>
           </div>
        </motion.div>
      </div>
    </section>
  );
}

// Section 5: Circular (0.666 - 0.833)
const CircularFeature = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0.2, 0.33, 0.66, 0.8], [0, 1, 1, 0]);
  const rotateDash = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section ref={ref} className="h-[200vh] relative bg-[#0f0905]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2000')] bg-cover opacity-10 sepia contrast-150 pointer-events-none"></div>
        <motion.div style={{ opacity }} className="relative z-10 px-6 md:px-12 max-w-xl">
           <h3 className="text-orange-600 font-mono text-xs font-bold tracking-widest mb-4 uppercase">Perfectly Round</h3>
           <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase leading-tight">Now 37.9% More<br/>Circular</h2>
           <p className="text-orange-900 font-mono text-sm">C = 2πr</p>
        </motion.div>
        
        {/* Animated rings */}
        <motion.div style={{ rotate: rotateDash, opacity }} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] border-[2px] border-dashed border-orange-500/20 rounded-full pointer-events-none mix-blend-screen" />
      </div>
    </section>
  );
}

// Section 6: Flip Broadcast (0.833 - 1.0)
const FlipFeature = ({ flipColor }: { flipColor?: any }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const fallbackColor = useTransform(scrollYProgress, [0, 1], ["#ffffff", "#ffffff"]);
  const color = flipColor || fallbackColor;
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1.2, 1.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.3, 0.6]);
  
  return (
    <section ref={ref} className="h-[200vh] relative bg-[#080a08]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
         {/* Ambient light locked to section center */}
         <motion.div style={{ scale, opacity }} className="absolute flex items-center justify-center pointer-events-none">
           <motion.div
              style={{ backgroundColor: color }}
              className="w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] rounded-full mix-blend-screen blur-[120px]"
              animate={{ opacity: [0.6, 1, 0.6], scale: [0.9, 1.1, 0.9] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
           />
         </motion.div>
      </div>
    </section>
  );
}

// Hardware Diagram Component shown when back face is revealed
const HardwareDiagram = ({ p }: { p: any }) => {
  // Use scroll progress to define opacities for different detail sets
  const op1 = useTransform(p, [0, 0.88, 0.89, 1], [1, 1, 0, 0]);
  const op2 = useTransform(p, [0.88, 0.89, 0.92, 0.93], [0, 1, 1, 0]);
  const op3 = useTransform(p, [0.92, 0.93, 0.96, 0.97], [0, 1, 1, 0]);
  const op4 = useTransform(p, [0.96, 0.97, 1, 1], [0, 1, 1, 1]);

  return (
    <div className="absolute inset-0 pointer-events-none z-20 mix-blend-screen transition-colors duration-200">
      <svg className="w-full h-full drop-shadow-lg" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Top Left */}
        <polyline points="15,30 28,30 38,40" fill="none" stroke="currentColor" strokeWidth="0.2" className="opacity-60" />
        <circle cx="38" cy="40" r="0.8" fill="currentColor" />

        {/* Top Right */}
        <polyline points="85,25 72,25 60,38" fill="none" stroke="currentColor" strokeWidth="0.2" className="opacity-60" />
        <circle cx="60" cy="38" r="0.8" fill="currentColor" />

        {/* Bottom Left */}
        <polyline points="15,70 28,70 40,58" fill="none" stroke="currentColor" strokeWidth="0.2" className="opacity-60" />
        <circle cx="40" cy="58" r="0.8" fill="currentColor" />

        {/* Bottom Right */}
        <polyline points="85,75 72,75 62,62" fill="none" stroke="currentColor" strokeWidth="0.2" className="opacity-60" />
        <circle cx="62" cy="62" r="0.8" fill="currentColor" />
      </svg>

      {/* Text Overlays - Top Left (Y=30) */}
      <div className="absolute text-right flex flex-col justify-end" style={{ bottom: '70.5%', left: '1%', width: '25%' }}>
         <motion.div style={{ opacity: op1 }} className="absolute bottom-0 right-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current leading-none drop-shadow-md">A1 CORE</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">NEURAL COMPUTE</p>
         </motion.div>
         <motion.div style={{ opacity: op2 }} className="absolute bottom-0 right-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current leading-none drop-shadow-md">SECURE ENCLAVE</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">E2E ENCRYPTION</p>
         </motion.div>
         <motion.div style={{ opacity: op3 }} className="absolute bottom-0 right-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current leading-none drop-shadow-md">PULSE SYNC</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">TIME-OF-FLIGHT</p>
         </motion.div>
         <motion.div style={{ opacity: op4 }} className="absolute bottom-0 right-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current leading-none drop-shadow-md">MESH PROTOCOL</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">P2P RELAY</p>
         </motion.div>
      </div>

      {/* Top Right - Above Line (Y=25) */}
      <div className="absolute text-left flex flex-col justify-end" style={{ bottom: '75.5%', left: '74%', width: '25%' }}>
         <motion.div style={{ opacity: op1 }} className="absolute bottom-0 left-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current leading-none drop-shadow-md">ANTENNA</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">UWB & BT 5.0</p>
         </motion.div>
         <motion.div style={{ opacity: op2 }} className="absolute bottom-0 left-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current leading-none drop-shadow-md">ALERT SYSTEM</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">90dB PIEZO SPK</p>
         </motion.div>
         <motion.div style={{ opacity: op3 }} className="absolute bottom-0 left-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current leading-none drop-shadow-md">DATA LINK</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">2.4GHZ RADIO</p>
         </motion.div>
         <motion.div style={{ opacity: op4 }} className="absolute bottom-0 left-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current leading-none drop-shadow-md">RADAR ARRAY</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">MM-WAVE SENSOR</p>
         </motion.div>
      </div>

      {/* Bottom Left - Below Line (Y=70) */}
      <div className="absolute text-right flex flex-col justify-start" style={{ top: '70.8%', left: '1%', width: '25%' }}>
         <motion.div style={{ opacity: op1 }} className="absolute top-0 right-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current mt-0.5 leading-none drop-shadow-md">POWER</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">LI-ION CELL</p>
         </motion.div>
         <motion.div style={{ opacity: op2 }} className="absolute top-0 right-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current mt-0.5 leading-none drop-shadow-md">GYRO UNIT</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">6-AXIS IMU</p>
         </motion.div>
         <motion.div style={{ opacity: op3 }} className="absolute top-0 right-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current mt-0.5 leading-none drop-shadow-md">TELEMETRY</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">STATE ENGINE</p>
         </motion.div>
         <motion.div style={{ opacity: op4 }} className="absolute top-0 right-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current mt-0.5 leading-none drop-shadow-md">THERMAL</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">GRAPHENE PAD</p>
         </motion.div>
      </div>

      {/* Bottom Right - Below Line (Y=75) */}
      <div className="absolute text-left flex flex-col justify-start" style={{ top: '75.8%', left: '74%', width: '25%' }}>
         <motion.div style={{ opacity: op1 }} className="absolute top-0 left-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current mt-0.5 leading-none drop-shadow-md">INDUCTION</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">QI WIRELESS</p>
         </motion.div>
         <motion.div style={{ opacity: op2 }} className="absolute top-0 left-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current mt-0.5 leading-none drop-shadow-md">HAPTICS</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">LINEAR MOTOR</p>
         </motion.div>
         <motion.div style={{ opacity: op3 }} className="absolute top-0 left-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current mt-0.5 leading-none drop-shadow-md">MAGNETIC</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">N52 RING</p>
         </motion.div>
         <motion.div style={{ opacity: op4 }} className="absolute top-0 left-0 w-full">
           <h4 className="pb-0.5 text-[12px] md:text-[16px] font-extrabold font-mono tracking-widest mb-0.5 text-current mt-0.5 leading-none drop-shadow-md">DIAGNOSTICS</h4>
           <p className="text-[8px] md:text-[10px] text-white/90 font-semibold font-mono tracking-wider leading-none drop-shadow-sm">JTAG PINOUT</p>
         </motion.div>
      </div>
    </div>
  );
}

// Global App Composition 
export default function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  
  // Tracks overall progress across all 6 sections (1200vh)
  const { scrollYProgress: p } = useScroll({ 
    target: mainRef, 
    offset: ["start start", "end end"] 
  });

  // Mouse Parallax values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX / innerWidth) * 2 - 1);
      mouseY.set((e.clientY / innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Global Coaster Transformations mapped over 1200vh total scroll
  // Tilted at intro, flat in location, perspective tilted on desks, flat on circular, flipped at end.
  const rotateXTarget = useTransform(p, 
    [0, 0.08, 0.166, 0.333, 0.4, 0.5, 0.666, 0.75, 0.833, 1],
    [45, 0,    0,     0,     65,  65,  65,    0,    0,     0]
  );
  
  const rotateYTarget = useTransform(p, 
    [0, 0.833, 0.87, 0.91, 0.95, 0.99, 1],
    [0, 0,     180,  540,  900,  1260, 1260]
  );
  
  // Continuous slow spin until the last section, then stop for the flip
  const rotateZTarget = useTransform(p, [0, 0.833, 1], [0, 1080, 1080]);

  // Spring physics for snappy, realistic motion
  const snapPhysics = { damping: 14, stiffness: 180, mass: 0.8 };
  const scrollRotateX = useSpring(rotateXTarget, snapPhysics);
  const scrollRotateY = useSpring(rotateYTarget, snapPhysics);
  const rotateZ = useSpring(rotateZTarget, { damping: 30, stiffness: 80, mass: 1 });
  
  // Smooth mouse tilt parallax
  const mouseTiltX = useSpring(useTransform(mouseY, [-1, 1], [15, -15]), { damping: 30, stiffness: 200, mass: 0.5 });
  const mouseTiltY = useSpring(useTransform(mouseX, [-1, 1], [-15, 15]), { damping: 30, stiffness: 200, mass: 0.5 });

  // Combine scroll animation and mouse parallax
  const rotateX = useTransform(() => scrollRotateX.get() + mouseTiltX.get());
  const rotateY = useTransform(() => scrollRotateY.get() + mouseTiltY.get());
  
  // Dynamic scaling
  const scale = useTransform(p, 
    [0, 0.08, 0.166, 0.25, 0.333, 0.4, 0.5, 0.666, 0.75, 0.833, 0.95, 1],
    [1.4, 1.8, 0.6,  0.9,  0.9,   1.1, 1.1, 1.1,   1.2,  1.2,   1.5,  1.5]
  );

  // Y Offset to position it on the desk effectively
  const yOffset = useTransform(p, 
    [0, 0.333, 0.4, 0.5, 0.666, 0.75, 1],
    [0, 0,     100, 100, 100,   0,    0]
  );

  const backFaceColor = useTransform(p, 
    [0, 0.89, 0.891, 0.93, 0.931, 0.97, 0.971, 1],
    ["#ffffff", "#ffffff", "#ef4444", "#ef4444", "#3b82f6", "#3b82f6", "#ec4899", "#ec4899"]
  );

  return (
    <div className="bg-black min-h-screen text-white antialiased selection:bg-[#ffddc1] selection:text-black">
      <Navbar />
      <ScrollParticles />
      
      {/* GLOBAL FIXED SINGLE COASTER ELEMENT */}
      {/* Wrapping with perspective so the rotateX feels truly 3D over the whole page */}
      <div className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center [perspective:1000px]">
        
        <motion.div 
          style={{ 
            scale, 
            rotateX, 
            rotateY,
            rotateZ, 
            y: yOffset
          }}
          className="w-56 h-56 md:w-80 md:h-80 relative [transform-style:preserve-3d] z-10"
        >
          {/* 3D Cylindrical Edge thickness stack */}
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={`edge-${i}`}
              className="absolute inset-0 rounded-full border-[0.5px] border-white/20 shadow-[inset_0_0_20px_rgba(0,0,0,1)] bg-gradient-to-tr from-[#3a3a3a] via-[#111] to-[#4a4a4a]"
              style={{ transform: `translateZ(${i - 8}px)` }}
            />
          ))}

          {/* Front Face: The Coaster UI */}
          <div className="absolute inset-0 [backface-visibility:hidden] [transform:translateZ(8.5px)]">
             <CoasterGeometry className="shadow-[inset_0_2px_4px_rgba(255,255,255,0.05),0_10px_30px_rgba(0,0,0,0.8)]" />
          </div>
          
          {/* Back Face: The Location Broadcaster UI (seen when flipped 180deg) */}
          <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)_translateZ(8.5px)]">
             <motion.div 
                style={{ 
                  backgroundColor: backFaceColor,
                  boxShadow: useTransform(backFaceColor, c => `0 0 60px ${c}, inset 0 0 80px rgba(0,0,0,0.5)`)
                }} 
                className="w-full h-full rounded-full border-[1px] border-white/20 flex flex-col items-center justify-center p-6 transition-colors duration-100 relative overflow-hidden ring-1 ring-black/50"
             >
                {/* Physical casing etchings */}
                <div className="absolute inset-2 rounded-full border border-black/10 pointer-events-none z-0" />
                <div className="absolute inset-6 rounded-full border border-black/20 shadow-[inset_0_4px_10px_rgba(0,0,0,0.2)] pointer-events-none z-0" />
                <div className="absolute inset-[30%] rounded-full border border-black/15 pointer-events-none z-0 border-dashed" />
                
                {/* Shiny overlay on back face */}
                <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.3)_90deg,transparent_180deg,rgba(255,255,255,0.3)_270deg,transparent_360deg)] mix-blend-overlay opacity-60 pointer-events-none z-10" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/40 to-transparent pointer-events-none z-10" />

                <div className="w-[45%] h-[45%] rounded-full bg-black/20 shadow-[inset_0_2px_15px_rgba(0,0,0,0.5)] border border-black/30 absolute z-0 flex items-center justify-center pointer-events-none">
                     <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
                </div>

                <div className="text-black text-4xl mb-1 animate-pulse relative z-20 filter drop-shadow-sm">●</div>
                <div 
                  className="text-black font-mono text-[9px] md:text-sm font-bold text-center leading-relaxed transition-colors duration-100 mix-blend-color-burn relative z-20 py-1"
                >
                   LAT: 34.0522<br/>LNG: -118.2437<br/><br/>TRACKING ENCRYPTED
                </div>
             </motion.div>
          </div>
        </motion.div>

        {/* Stable Hardware Diagram OVERLAY - only visible in last section */}
        <motion.div 
          style={{ opacity: useTransform(p, [0.8, 0.85], [0, 1]), color: backFaceColor }} 
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-50 mix-blend-lighten"
        >
          <div className="w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] relative pointer-events-none">
            <HardwareDiagram p={p} />
          </div>
        </motion.div>
      </div>

      {/* 1200vh total explicit scroll boundaries */}
      <main ref={mainRef} className="relative w-full">
        <IntroHero />        {/* 0.000 - 0.166 */}
        <LocationSection />  {/* 0.166 - 0.333 */}
        <DeskFeature />      {/* 0.333 - 0.500 */}
        <ThermoFeature />    {/* 0.500 - 0.666 */}
        <CircularFeature />  {/* 0.666 - 0.833 */}
        <FlipFeature flipColor={backFaceColor} />      {/* 0.833 - 1.000 */}
      </main>
      
      <ParallaxFooter />
    </div>
  );
}

const ParallaxFooter = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [-150, 0]);

  return (
    <footer ref={ref} className="h-[80vh] w-full relative z-[60] bg-[#080a08] flex items-center justify-center overflow-hidden">
      {/* Seamless top fade from the previous section */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#080a08] to-transparent z-20 pointer-events-none" />
      
      <motion.div 
         initial={{ y: 50, opacity: 0 }}
         whileInView={{ y: 0, opacity: 1 }}
         transition={{ duration: 0.8, ease: "easeOut" }}
         viewport={{ margin: "0px" }}
         className="relative z-10 px-6 text-center"
      >
        <div className="text-purple-400/80 font-mono text-sm tracking-[0.3em] font-semibold mb-6 uppercase drop-shadow-md">Get in touch with us</div>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-10 tracking-tighter drop-shadow-2xl">
          OCENA SMART SOLUTIONS
        </h2>
        
        <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
           <a href="#contact" className="bg-white text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
             Contact Sales
           </a>
        </div>
      </motion.div>

      <motion.div style={{ y }} className="absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-screen scale-110">
          <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" alt="Tech background" className="w-full h-full object-cover blur-[2px]" />
      </motion.div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(8,10,8,0.8)_80%,rgba(8,10,8,1)_100%)] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080a08] via-transparent to-[#080a08] pointer-events-none z-0 opacity-80" />
    </footer>
  );
}


