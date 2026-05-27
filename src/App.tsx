import { ArrowRight, Linkedin, MessageCircle, Twitter } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "motion/react";
import React, { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" className={className}>
      <path d="M 128.005 191.173 C 128.448 156.208 156.93 128 192 128 L 192 64 L 128 64 C 128 99.346 99.346 128 64 128 L 64 192 L 128 192 Z M 192 256 L 64 256 C 28.654 256 0 227.346 0 192 L 0 64 L 64 64 L 64 0 L 192 0 C 227.346 0 256 28.654 256 64 L 256 192 L 192 192 Z" />
    </svg>
  );
}

function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-5">
      <div className="max-w-[88rem] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <LogoIcon className="w-7 h-7 text-black" />
          <span className="text-2xl font-medium tracking-tight text-black">Ocena Smart Solution</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["Network", "Ecosystem", "Rewards", "Help", "News"].map((item) => (
            <a key={item} href="#" className="text-base text-gray-700 hover:text-black font-medium transition-colors duration-200">
              {item}
            </a>
          ))}
        </div>
        <div>
          <button className="bg-black text-white text-base font-medium px-7 py-2.5 rounded-full hover:bg-gray-800 transition-colors duration-200">
            Open Wallet
          </button>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const springConfig = { damping: 30, stiffness: 150, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const m1X = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const m1Y = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);
  const m2X = useTransform(smoothX, [-0.5, 0.5], [40, -40]);
  const m2Y = useTransform(smoothY, [-0.5, 0.5], [40, -40]);
  const m3X = useTransform(smoothX, [-0.5, 0.5], [-60, 60]);
  const m3Y = useTransform(smoothY, [-0.5, 0.5], [-60, 60]);
  const m4X = useTransform(smoothX, [-0.5, 0.5], [80, -80]);
  const m4Y = useTransform(smoothY, [-0.5, 0.5], [80, -80]);

  const videoX = useTransform(smoothX, [-0.5, 0.5], [15, -15]);
  const videoY = useTransform(smoothY, [-0.5, 0.5], [15, -15]);

  return (
    <main className="flex-1 px-6 pt-20 pb-6 flex items-end max-w-[88rem] mx-auto w-full">
      <div 
        className="relative w-full rounded-2xl overflow-hidden" 
        style={{ height: "calc(100vh - 96px)" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      >
        <motion.video 
          autoPlay 
          muted 
          loop 
          playsInline 
          style={{ x: videoX, y: videoY, scale: 1.05 }}
          className="object-cover absolute inset-0 w-full h-full"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_161253_c72b1869-400f-45ed-ac0c-52f68c2ed5bd.mp4"
        />
        
        <div className="relative z-10 flex flex-col items-start justify-start h-full p-12 pt-36">
          <h1 className="text-black text-5xl md:text-6xl font-medium leading-tight max-w-xl mb-4" style={{ letterSpacing: "-0.04em" }}>
            Your Wealth<br />Works
          </h1>
          <p className="text-black/70 text-base md:text-lg max-w-md mb-8 leading-relaxed" style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }}>
            An automated, reward-powered digital dollar built for native passive earnings and effortless connection into DeFi.
          </p>
          <button className="inline-flex items-center gap-3 bg-black text-white text-base md:text-lg font-medium pl-8 pr-2 py-2 rounded-full hover:bg-gray-800 transition-colors duration-200">
            Join us
            <div className="bg-white rounded-full p-2 flex items-center justify-center">
              <ArrowRight className="w-5 h-5 text-black" />
            </div>
          </button>
          
          <div className="mt-24 w-full max-w-md overflow-hidden relative">
            <style>{`
              @keyframes marquee {
                0% { transform: translateX(0%); }
                100% { transform: translateX(-50%); }
              }
              .marquee-track {
                display: flex;
                width: max-content;
                animation: marquee 22s linear infinite;
              }
            `}</style>
            <div className="marquee-track">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex items-center">
                  <span className="mx-7 shrink-0 text-black/60 whitespace-nowrap" style={{ fontFamily: "Georgia, serif", fontWeight: 700, letterSpacing: "-0.02em", fontSize: "15px" }}>Stripe</span>
                  <span className="mx-7 shrink-0 text-black/60 whitespace-nowrap uppercase" style={{ fontFamily: "Arial, sans-serif", fontWeight: 900, letterSpacing: "0.08em", fontSize: "13px" }}>Coinbase</span>
                  <span className="mx-7 shrink-0 text-black/60 whitespace-nowrap italic" style={{ fontFamily: "'Trebuchet MS', sans-serif", fontWeight: 600, letterSpacing: "0.01em", fontSize: "15px" }}>Uniswap</span>
                  <span className="mx-7 shrink-0 text-black/60 whitespace-nowrap uppercase" style={{ fontFamily: "'Courier New', monospace", fontWeight: 700, letterSpacing: "0.12em", fontSize: "13px" }}>Aave</span>
                  <span className="mx-7 shrink-0 text-black/60 whitespace-nowrap" style={{ fontFamily: "Palatino, 'Book Antiqua', serif", fontWeight: 400, letterSpacing: "-0.01em", fontSize: "16px" }}>Compound</span>
                  <span className="mx-7 shrink-0 text-black/60 whitespace-nowrap" style={{ fontFamily: "Impact, 'Arial Narrow', sans-serif", fontWeight: 400, letterSpacing: "0.04em", fontSize: "14px" }}>MakerDAO</span>
                  <span className="mx-7 shrink-0 text-black/60 whitespace-nowrap" style={{ fontFamily: "Verdana, sans-serif", fontWeight: 700, letterSpacing: "-0.03em", fontSize: "13px" }}>Chainlink</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function InfoSection() {
  return (
    <section className="bg-[#F5F5F5] px-6 py-24 overflow-hidden">
      <div className="max-w-[88rem] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-start"
        >
          <div>
            <h2 className="text-black text-4xl md:text-5xl font-medium leading-tight mb-8" style={{ letterSpacing: "-0.03em" }}>
              Meet Ocena Smart Solution.
            </h2>
            <button className="inline-flex items-center gap-3 bg-black text-white text-base font-medium pl-6 pr-1.5 py-1.5 rounded-full hover:bg-gray-800 transition-colors duration-200">
              Discover it
              <div className="bg-white rounded-full p-1.5 flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-black" />
              </div>
            </button>
          </div>
          <div>
            <p className="text-black/70 text-2xl md:text-3xl leading-relaxed">
              Ocena Smart Solution is a reward-earning dollar coin that lets your savings grow while remaining tied to the U.S. dollar.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div 
            className="lg:col-span-2 rounded-2xl p-7 min-h-80 flex flex-col justify-between"
            style={{
              backgroundImage: "url('https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260423_164207_f243351d-ed59-48ec-83a0-a5e996bdbe3c.png&w=1280&q=85')",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >
            <h3 className="text-black text-2xl font-medium leading-snug" style={{ letterSpacing: "-0.02em" }}>
              Savings that bloom
            </h3>
            <p className="text-black/70 text-base max-w-xs">
              Gain steady returns as your dollar tokens are routed into top-performing DeFi strategies.
            </p>
          </div>

          <div className="bg-[#2B2644] rounded-2xl p-7 min-h-80 flex flex-col justify-between">
            <h3 className="text-white text-2xl font-medium leading-snug whitespace-pre-line" style={{ letterSpacing: "-0.02em" }}>
              Always fluid,{"\n"}always pegged.
            </h3>
            <p className="text-white/60 text-base">
              Keep fully dollar-anchored with on-demand access to funds — no lockups or waits.
            </p>
          </div>

          <div className="bg-[#2B2644] rounded-2xl p-7 min-h-80 flex flex-col justify-between">
             <h3 className="text-white text-2xl font-medium leading-snug whitespace-pre-line" style={{ letterSpacing: "-0.02em" }}>
              Fully{"\n"}automated
            </h3>
            <p className="text-white/60 text-base">
              Skip the task of tuning positions yourself. Ocena Smart Solution runs in the background for you.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BackedBySection() {
  return (
    <section className="bg-[#F5F5F5] px-6 py-12 md:py-0 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-[88rem] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 items-center"
      >
        <div className="md:col-span-1">
          <p className="text-black/70 text-base leading-relaxed whitespace-pre-line">
            Funded by premier partners{"\n"}and forward-thinking leaders.
          </p>
        </div>
        <div className="md:col-span-3 overflow-hidden relative">
          <style>{`
            @keyframes backers-marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .backers-track {
              display: flex;
              width: max-content;
              animation: backers-marquee 30s linear infinite;
            }
          `}</style>
          <div className="backers-track py-12">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center">
                <span className="mx-10 shrink-0 text-black/50 whitespace-nowrap" style={{ fontFamily: "'Times New Roman', serif", fontWeight: 400, letterSpacing: "0.02em", fontSize: "14px" }}>Fundamental Labs</span>
                <span className="mx-10 shrink-0 text-black/50 whitespace-nowrap uppercase" style={{ fontFamily: "'Arial Black', sans-serif", fontWeight: 900, letterSpacing: "0.08em", fontSize: "16px" }}>KUCOIN</span>
                <span className="mx-10 shrink-0 text-black/50 whitespace-nowrap" style={{ fontFamily: "Impact, sans-serif", fontWeight: 700, letterSpacing: "0.05em", fontSize: "18px" }}>NGC</span>
                <span className="mx-10 shrink-0 text-black/50 whitespace-nowrap" style={{ fontFamily: "Georgia, serif", fontWeight: 600, letterSpacing: "-0.02em", fontSize: "17px" }}>NxGen</span>
                <span className="mx-10 shrink-0 text-black/50 whitespace-nowrap" style={{ fontFamily: "Helvetica, sans-serif", fontWeight: 700, letterSpacing: "-0.01em", fontSize: "15px" }}>Matter Labs</span>
                <span className="mx-10 shrink-0 text-black/50 whitespace-nowrap uppercase" style={{ fontFamily: "Verdana, sans-serif", fontWeight: 700, letterSpacing: "0.06em", fontSize: "14px" }}>DEXTools</span>
                <span className="mx-10 shrink-0 text-black/50 whitespace-nowrap" style={{ fontFamily: "'Courier New', monospace", fontWeight: 700, letterSpacing: "0.18em", fontSize: "14px" }}>NGRAVE</span>
                <span className="mx-10 shrink-0 text-black/50 whitespace-nowrap" style={{ fontFamily: "Palatino, serif", fontWeight: 500, letterSpacing: "0.03em", fontSize: "15px" }}>Polychain</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function UseCasesSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const springConfig = { damping: 30, stiffness: 150, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const m1X = useTransform(smoothX, [-0.5, 0.5], [40, -40]);
  const m1Y = useTransform(smoothY, [-0.5, 0.5], [40, -40]);
  const m2X = useTransform(smoothX, [-0.5, 0.5], [-60, 60]);
  const m2Y = useTransform(smoothY, [-0.5, 0.5], [-60, 60]);

  const videoX = useTransform(smoothX, [-0.5, 0.5], [15, -15]);
  const videoY = useTransform(smoothY, [-0.5, 0.5], [15, -15]);

  return (
    <section className="bg-[#F5F5F5] px-6 py-24 overflow-hidden">
      <div className="max-w-[88rem] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:pr-12 md:pt-2"
          >
            <div className="text-black/60 text-sm mb-2 font-medium">Ocena Smart Solution in Practice</div>
            <h2 className="text-5xl md:text-6xl font-medium leading-none mb-6 text-black" style={{ letterSpacing: "-0.04em" }}>
              Use modes
            </h2>
            <p className="text-black/60 text-base leading-relaxed max-w-sm">
              Ocena Smart Solution powers a wide range of modes for builders, companies and treasuries wanting safe and rewarding stablecoin integrations plus more.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative rounded-3xl overflow-hidden min-h-[720px] w-full"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
          >
            <motion.video 
              autoPlay 
              muted 
              loop 
              playsInline 
              style={{ x: videoX, y: videoY, scale: 1.05 }}
              className="object-cover absolute inset-0 w-full h-full"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_183428_ab5e672a-f608-4dcb-b319-f3e040f02e2d.mp4"
            />

            <div className="relative z-10 p-10 md:p-12">
              <h3 className="text-4xl md:text-5xl font-medium leading-tight mb-5 text-black" style={{ letterSpacing: "-0.03em" }}>
                Commerce
              </h3>
              <p className="text-black/70 text-base max-w-md mb-8">
                Lift customer retention by offering Ocena Smart Solution, a trusted dollar-backed stablecoin with strong yields, letting your patrons earn with zero effort on your platform.
              </p>
              <div>
                <a href="#" className="inline-flex items-center gap-3 group text-black font-medium">
                  <div className="w-9 h-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center group-hover:bg-white transition-colors duration-200">
                    <ArrowRight className="w-4 h-4 text-black" />
                  </div>
                  Know more
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white px-6 pt-24 pb-12">
      <div className="max-w-[88rem] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <LogoIcon className="w-8 h-8 text-white" />
              <span className="text-2xl font-medium tracking-tight">Ocena Smart Solution</span>
            </div>
            <p className="text-white/60 mb-6 max-w-sm leading-relaxed">
              An automated, reward-powered digital dollar built for native passive earnings and effortless connection into DeFi.
            </p>
            <form className="flex max-w-sm w-full" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 px-4 py-3 rounded-l-lg outline-none flex-1 text-white placeholder:text-white/40 border border-white/10 focus:border-white/30 transition-colors" 
              />
              <button className="bg-white text-black px-5 py-3 rounded-r-lg font-medium hover:bg-gray-200 transition-colors">
                Subscribe
              </button>
            </form>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <h4 className="font-medium text-lg mb-4">Product</h4>
            <ul className="space-y-3 text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Network</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ecosystem</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Rewards</a></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-medium text-lg mb-4">Resources</h4>
            <ul className="space-y-3 text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Developers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Media Kit</a></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-medium text-lg mb-4">Company</h4>
            <ul className="space-y-3 text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mb-8 mt-12">
          <p className="text-white/40 text-[11px] leading-relaxed max-w-5xl">
            Disclaimer: Ocena Smart Solution is a digital asset. The value of Ocena Smart Solution tokens is subject to market risks, including the possible loss of principal. Ocena Smart Solution is not insured by the FDIC or any government agency. The yields are sourced from decentralized finance protocols and carry smart contract and protocol risks. Please review all terms and conditions and consult with professional advisors before participation.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-4">
          <div className="text-white/50 text-sm">
            © {new Date().getFullYear()} Ocena Smart Solutions, Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-white/50 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors text-white/60">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors text-white/60">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors text-white/60">
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SmoothScroll({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { damping: 30, mass: 0.1, stiffness: 100 });
  const transformY = useTransform(smoothY, (v) => -v);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      if (contentRef.current) setContentHeight(contentRef.current.scrollHeight);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    
    let observer: ResizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(handleResize);
      if (contentRef.current) observer.observe(contentRef.current);
    }
    return () => {
      window.removeEventListener("resize", handleResize);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <>
      <div style={{ height: contentHeight }} className="w-full relative pointer-events-none" />
      <motion.div ref={contentRef} style={{ y: transformY }} className="w-full fixed top-0 left-0 flex flex-col will-change-transform">
        {children}
      </motion.div>
    </>
  );
}

const Halo3DCoin = React.forwardRef<THREE.Group, { posX: any; posY: any; scale: any; rotY: any; rotX: any }>(({ posX, posY, scale, rotY, rotX }, ref) => {
  const internalRef = useRef<THREE.Group>(null);
  
  // Expose the internalRef to the forwarded ref
  React.useImperativeHandle(ref, () => internalRef.current as THREE.Group);

  const normalMap = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const context = canvas.getContext('2d');
    if (context) {
      context.fillStyle = 'rgb(128,128,255)';
      context.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 40000; i++) {
        context.fillStyle = `rgb(${Math.random() * 255},${Math.random() * 255},255)`;
        context.fillRect(Math.random() * 512, Math.random() * 512, 1.5, 1.5);
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(10, 10);
    return texture;
  }, []);

  useFrame((state) => {
    if (!internalRef.current) return;
    internalRef.current.position.x = posX.get();
    internalRef.current.position.y = posY.get() + Math.sin(state.clock.elapsedTime * 1.5) * 0.15;
    
    const s = scale.get();
    internalRef.current.scale.set(s, s, s);

    const targetRotX = rotX.get() + Math.sin(state.clock.elapsedTime * 0.5) * 0.05 + state.pointer.y * 0.3;
    const targetRotY = state.clock.elapsedTime * 0.3 + rotY.get() + state.pointer.x * 0.3;

    internalRef.current.rotation.x = THREE.MathUtils.lerp(internalRef.current.rotation.x, targetRotX, 0.1);
    internalRef.current.rotation.y = THREE.MathUtils.lerp(internalRef.current.rotation.y, targetRotY, 0.1);
  });

  return (
    <group ref={internalRef}>
      {/* Coin geometry */}
      <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[2, 2, 0.3, 64]} />
        <meshStandardMaterial 
          color="#9b72cf" 
          metalness={0.9} 
          roughness={0.15}
          normalMap={normalMap} // Add complex custom normal map
          normalScale={new THREE.Vector2(0.15, 0.15)}
        />
      </mesh>
      
      {/* Inner ridge */}
      <mesh castShadow receiveShadow position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.8, 1.8, 0.35, 64]} />
        <meshStandardMaterial 
          color="#8A5AEC" 
          metalness={1} 
          roughness={0.1}
        />
      </mesh>

      {/* Decorative center element representing the Halo Logo */}
      <mesh castShadow receiveShadow position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.4, 64]} />
        <meshStandardMaterial 
          color="#ffffff" 
          metalness={0.9} 
          roughness={0.05}
        />
      </mesh>
    </group>
  );
});

function Coin3DTransition() {
  const { scrollY } = useScroll();
  const [vh, setVh] = useState(1000);
  const coinRef = useRef<THREE.Group>(null);
  
  useEffect(() => {
    const update = () => { setVh(window.innerHeight); };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const physics = { damping: 40, mass: 0.2, stiffness: 80 };
  const smoothScrollY = useSpring(scrollY, physics);

  const scrollPoints = [0, vh * 1, vh * 2, vh * 3, vh * 4, vh * 5, vh * 6, vh * 7];

  // Convert from DOM vw/vh mapping to Scene 3D coordinates (-3 to +3 range generally)
  const sceneX = useTransform(smoothScrollY, scrollPoints, [0, 0, -1.5, 1.5, 0, -1.5, 1.5, 1.5]);
  const sceneY = useTransform(smoothScrollY, scrollPoints, [-0.5, 1.2, 0, 0, 1.6, 0, 0, 0]);
  const sceneScale = useTransform(smoothScrollY, scrollPoints, [0.4, 0.8, 0.75, 0.75, 0.9, 0.75, 0.75, 0.75]);

  const coinRotYNum = useTransform(smoothScrollY, scrollPoints, [0, Math.PI, Math.PI * 2.5, Math.PI * 3.8, Math.PI * 5.0, Math.PI * 6.2, Math.PI * 7.5, Math.PI * 7.5]);
  const coinRotXNum = useTransform(smoothScrollY, scrollPoints, [0.2, 0.1, 0, 0, 0.1, 0, 0, 0]);

  // Longer padding for smooth text fades without overlapping abruptly 
  const textOpacityTransition = (start: number) => useTransform(smoothScrollY, [vh * (start - 0.5), vh * start, vh * (start + 0.4), vh * (start + 0.7)], [0, 1, 1, 0]);
  const textYTransition = (start: number) => useTransform(smoothScrollY, [vh * (start - 0.5), vh * start], [40, 0]);

  const text1Opacity = textOpacityTransition(1); const text1Y = textYTransition(1);
  const text2Opacity = textOpacityTransition(2); const text2Y = textYTransition(2);
  const text3Opacity = textOpacityTransition(3); const text3Y = textYTransition(3);
  const text4Opacity = textOpacityTransition(4); const text4Y = textYTransition(4);
  const text5Opacity = textOpacityTransition(5); const text5Y = textYTransition(5);
  const text6Opacity = textOpacityTransition(6); const text6Y = textYTransition(6);

  const glowOpacity = useTransform(smoothScrollY, [0, vh * 0.5, vh * 6.7, vh * 7.0], [0, 1, 1, 0]);

  const overlayOpacity = useTransform(smoothScrollY, [vh * 6.7, vh * 6.9], [1, 0]);
  const overlayVisibility = useTransform(smoothScrollY, (y) => (y > vh * 7.0 ? "hidden" : "visible"));

  return (
    <motion.div style={{ opacity: overlayOpacity, visibility: overlayVisibility as any }} className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center bg-transparent">
      
      {/* Subtle Background Spice & Frosted Glass */}
      <motion.div style={{ opacity: glowOpacity }} className="absolute inset-0 z-[-1] pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[#F5F5F5]/60 backdrop-blur-3xl" />
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-purple-500/15 rounded-full blur-[100px] translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-sky-400/10 rounded-full blur-[120px] -translate-x-1/4 translate-y-1/4" />
        <div className="absolute top-1/2 left-1/2 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-indigo-400/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      </motion.div>

      {/* Full Screen Canvas prevents clipping */}
      <div className="absolute inset-0 w-full h-full">
        <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
           <ambientLight intensity={0.4} />
           <directionalLight position={[10, 10, -5]} intensity={1.5} />
           <directionalLight position={[-10, -10, 10]} intensity={0.5} color="#aaddff" />
           <spotLight position={[0, 8, 8]} angle={0.3} penumbra={1} intensity={12} castShadow color="#ffffff" shadow-bias={-0.0001} />
           <Environment preset="city" />
           <Halo3DCoin ref={coinRef} posX={sceneX} posY={sceneY} scale={sceneScale} rotY={coinRotYNum} rotX={coinRotXNum} />
        </Canvas>
      </div>

      {/* 1. Title */}
      <motion.div style={{ opacity: text1Opacity, y: text1Y }} className="absolute inset-0 flex flex-col items-center justify-center pt-[25vh] px-4">
        <h2 className="text-black text-5xl md:text-7xl font-medium tracking-tight whitespace-pre-line text-center" style={{ letterSpacing: "-0.03em" }}>
          The center of{"\n"}your new economy.
        </h2>
        <p className="text-black/60 mt-4 md:mt-6 text-lg md:text-xl max-w-lg text-center leading-relaxed">
           An automated engine running securely to generate native yield across DeFi.
        </p>
      </motion.div>

      {/* 2. About Us - Right Side */}
      <motion.div style={{ opacity: text2Opacity, y: text2Y }} className="absolute inset-0 flex flex-col items-start justify-center pl-[50vw] pr-[5vw] md:pl-[55vw] md:pr-[10vw]">
        <h2 className="text-black text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight whitespace-pre-line" style={{ letterSpacing: "-0.03em" }}>
          About Us.
        </h2>
        <p className="text-black/60 mt-3 md:mt-6 text-base md:text-xl leading-relaxed">
           We are building the most secure, deeply integrated digital dollar. Fully backed, always pegged, and working hard to accrue value without active management.
        </p>
      </motion.div>

      {/* 3. Core Features - Left Side */}
      <motion.div style={{ opacity: text3Opacity, y: text3Y }} className="absolute inset-0 flex flex-col items-start justify-center pr-[50vw] pl-[5vw] md:pr-[55vw] md:pl-[10vw]">
        <h2 className="text-black text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight whitespace-pre-line" style={{ letterSpacing: "-0.03em" }}>
          Core Features.
        </h2>
        <p className="text-black/60 mt-3 md:mt-6 text-base md:text-xl leading-relaxed">
           Experience instant settlements, zero locking periods, and auto-routing liquidity ensuring you always capture the highest market yields available.
        </p>
      </motion.div>

      {/* 4. Development - Center full */}
      <motion.div style={{ opacity: text4Opacity, y: text4Y }} className="absolute inset-0 flex flex-col items-center justify-center pt-[25vh] px-4 text-center">
        <h2 className="text-black text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight whitespace-pre-line" style={{ letterSpacing: "-0.03em" }}>
          Development Framework.
        </h2>
        <p className="text-black/60 mt-3 md:mt-6 text-base md:text-xl max-w-xl text-center leading-relaxed">
           Integrate Ocena Smart Solution directly into your existing smart contracts with just three lines of code. Composable and interoperable from day one.
        </p>
      </motion.div>

      {/* 5. Use Case - Right Side */}
      <motion.div style={{ opacity: text5Opacity, y: text5Y }} className="absolute inset-0 flex flex-col items-start justify-center pl-[50vw] pr-[5vw] md:pl-[55vw] md:pr-[10vw]">
        <h2 className="text-black text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight whitespace-pre-line" style={{ letterSpacing: "-0.03em" }}>
          Endless Use Cases.
        </h2>
        <p className="text-black/60 mt-3 md:mt-6 text-base md:text-xl leading-relaxed">
           From seamless cross-border payroll, global e-commerce checkouts, to completely on-chain decentralized exchanges – Ocena Smart Solution powers it all securely.
        </p>
      </motion.div>

      {/* 6. Case Study - Left Side */}
      <motion.div style={{ opacity: text6Opacity, y: text6Y }} className="absolute inset-0 flex flex-col items-start justify-center pr-[50vw] pl-[5vw] md:pr-[55vw] md:pl-[10vw]">
        <h2 className="text-black text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight whitespace-pre-line" style={{ letterSpacing: "-0.03em" }}>
          Case Study: PayFlo
        </h2>
        <p className="text-black/60 mt-3 md:mt-6 text-base md:text-xl leading-relaxed">
           PayFlo integrated Ocena Smart Solution to reduce checkout fees by 95% while offering their merchants an instant 4% APY on their unsettled USD balances.
        </p>
      </motion.div>

    </motion.div>
  );
}

export default function App() {
  return (
    <div className="flex flex-col bg-[#F5F5F5] min-h-screen w-full font-sans">
      <SmoothScroll>
        <div className="h-screen flex flex-col overflow-hidden relative border-b border-black/5">
           <Navbar />
           <HeroSection />
        </div>
        
        <div className="h-[700vh] w-full bg-[#F5F5F5]" />
        
        <InfoSection />
        <BackedBySection />
        <UseCasesSection />
        <Footer />
      </SmoothScroll>
      <Coin3DTransition />
    </div>
  );
}