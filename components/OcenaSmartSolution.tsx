"use client";

import { Environment, Float, Html } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { motion, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

type Pointer = {
  x: number;
  y: number;
  velocity: number;
};

type SceneState = {
  progress: number;
  phase: number;
  pointer: Pointer;
  finalProgress: number;
};

const navItems = ["INTRO", "FEATURES", "PRODUCT", "CONTACT"];

const sceneNotes = [
  { id: "01", label: "INPUT FIELD", value: "96 KHZ" },
  { id: "02", label: "VOICE DETECTION", value: "LIVE" },
  { id: "03", label: "DISC WAKE RING", value: "ACTIVE" },
  { id: "04", label: "AI LINK", value: "READY" }
];

const finalPanels = [
  {
    eyebrow: "01 / ABOUT",
    title: "A quiet AI surface for the room.",
    copy: "Ocena Disc sits as a single object: tap, speak, and let the AI respond without opening another screen.",
    side: "right",
    color: "#00e5ff",
    shadow: "rgba(0, 229, 255, 0.32)"
  },
  {
    eyebrow: "02 / CORE FEATURES",
    title: "Multi-language, voice detection, translation.",
    copy: "The core loop is simple: understand the speaker, identify intent, and translate the response into action.",
    side: "left",
    color: "#ff2d7a",
    shadow: "rgba(255, 45, 122, 0.34)"
  },
  {
    eyebrow: "03 / USE CASE",
    title: "Built for offices, hotels, clinics, and front desks.",
    copy: "A visitor can ask naturally. The disc captures the request and routes it to the right AI workflow.",
    side: "right",
    color: "#ffd34d",
    shadow: "rgba(255, 211, 77, 0.3)"
  },
  {
    eyebrow: "04 / CASE STUDY",
    title: "From spoken request to useful answer.",
    copy: "A multilingual guest asks for support. The disc detects the language, translates the intent, and gives a clear next step.",
    side: "left",
    color: "#8cff7a",
    shadow: "rgba(140, 255, 122, 0.26)"
  },
  {
    eyebrow: "05 / TAGLINE",
    title: "Talk to intelligence. Do not chase it.",
    copy: "Ocena Smart Solution turns the AI interface into a calm physical object.",
    side: "center",
    color: "#ede0cf",
    shadow: "rgba(237, 224, 207, 0.24)"
  }
];

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.42,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.82,
      touchMultiplier: 1.1
    });

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
}

function usePointer() {
  const [pointer, setPointer] = useState<Pointer>({ x: 0, y: 0, velocity: 0 });
  const last = useRef({ x: 0, y: 0, t: 0 });

  useEffect(() => {
    const move = (event: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(now - last.current.t, 16);
      const distance = Math.hypot(event.clientX - last.current.x, event.clientY - last.current.y);
      last.current = { x: event.clientX, y: event.clientY, t: now };
      setPointer({
        x: event.clientX,
        y: event.clientY,
        velocity: Math.min((distance / dt) * 100, 240)
      });
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return pointer;
}

function CustomCursor({ pointer }: { pointer: Pointer }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 210, damping: 28, mass: 0.45 });
  const smoothY = useSpring(y, { stiffness: 210, damping: 28, mass: 0.45 });
  const scale = useSpring(1 + Math.min(pointer.velocity / 210, 0.78), { stiffness: 180, damping: 24 });

  useEffect(() => {
    x.set(pointer.x);
    y.set(pointer.y);
  }, [pointer.x, pointer.y, x, y]);

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[120] hidden h-14 w-14 rounded-full border border-parchment/24 bg-brass/5 mix-blend-difference backdrop-blur-sm md:block"
      style={{ x: smoothX, y: smoothY, scale, translateX: "-50%", translateY: "-50%" }}
    >
      <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-parchment" />
    </motion.div>
  );
}

function MagneticLink({ children, href }: { children: React.ReactNode; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const move = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      gsap.to(el, {
        x: (event.clientX - rect.left - rect.width / 2) * 0.26,
        y: (event.clientY - rect.top - rect.height / 2) * 0.26,
        duration: 0.45,
        ease: "power3.out"
      });
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.34)" });

    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      className="group relative inline-flex h-9 items-center overflow-hidden rounded-full border border-parchment/12 px-4 font-mono text-[10px] tracking-[0.28em] text-parchment/62 transition-colors hover:border-brass/40 hover:text-parchment"
    >
      <span className="absolute inset-0 translate-y-full bg-brass/10 transition-transform duration-500 group-hover:translate-y-0" />
      <span className="relative">{children}</span>
    </a>
  );
}

function AiDisc({ state }: { state: SceneState }) {
  const group = useRef<THREE.Group>(null);
  const keyLight = useRef<THREE.SpotLight>(null);
  const { camera } = useThree();

  useFrame((renderState, delta) => {
    const progress = state.progress;
    const pointerX = (state.pointer.x / Math.max(window.innerWidth, 1) - 0.5) * 2;
    const pointerY = (state.pointer.y / Math.max(window.innerHeight, 1) - 0.5) * 2;
    const sceneA = THREE.MathUtils.smoothstep(progress, 0.0, 0.22);
    const sceneB = THREE.MathUtils.smoothstep(progress, 0.2, 0.44);
    const sceneC = THREE.MathUtils.smoothstep(progress, 0.43, 0.64);
    const sceneD = THREE.MathUtils.smoothstep(progress, 0.62, 0.78);
    const finalScene = Math.max(THREE.MathUtils.smoothstep(progress, 0.78, 0.88), THREE.MathUtils.smoothstep(state.finalProgress, 0.01, 0.08));
    const finalTurn = state.finalProgress;
    const finalPositions = [-1.35, 1.35, -1.35, 1.35, 0];
    const finalIndex = finalTurn * (finalPositions.length - 1);
    const finalLower = Math.min(finalPositions.length - 1, Math.floor(finalIndex));
    const finalUpper = Math.min(finalPositions.length - 1, finalLower + 1);
    const finalMix = finalIndex - finalLower;
    const finalX = THREE.MathUtils.lerp(finalPositions[finalLower], finalPositions[finalUpper], finalMix);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, THREE.MathUtils.lerp(0, 2.55, sceneB) - sceneC * 3.1 + sceneD * 0.9, 0.045);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.52 + sceneC * 1.7 - sceneD * 0.9 + finalScene * 0.64, 0.045);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6.3 - sceneA * 1.15 - sceneC * 1.1 + sceneD * 2.35 - finalScene * 1.35, 0.045);
    camera.lookAt(finalScene * finalX * 0.28, sceneD * -0.4 + finalScene * 0.1, 0);

    if (group.current) {
      const cinematicSpin = delta * (0.1 + sceneB * 0.26 + state.pointer.velocity * 0.0007) * (1 - finalScene);
      group.current.rotation.y += cinematicSpin;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, THREE.MathUtils.lerp(1.22 + pointerY * 0.1 - sceneB * 0.42 + sceneD * 0.78, 1.08, finalScene), 0.04);
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, group.current.rotation.y * (1 - finalScene) + (-0.95 + finalTurn * 1.9) * finalScene, 0.055);
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, THREE.MathUtils.lerp(pointerX * -0.15 + sceneC * 0.42, -0.28 + finalTurn * 0.56, finalScene), 0.045);
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, THREE.MathUtils.lerp(pointerX * 0.2 - sceneD * 1.05, finalX, finalScene), 0.05);
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, THREE.MathUtils.lerp(Math.sin(renderState.clock.elapsedTime * 0.72) * 0.08 - sceneD * 0.92, 0.05, finalScene), 0.05);
      group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, THREE.MathUtils.lerp(1.42 + sceneA * 0.18 + sceneC * 0.62 - sceneD * 0.32, 1.18, finalScene), 0.04));
    }

    if (keyLight.current) {
      keyLight.current.position.x = THREE.MathUtils.lerp(keyLight.current.position.x, -3 + pointerX * 2.4 + sceneD * 4.2, 0.06);
      keyLight.current.position.y = THREE.MathUtils.lerp(keyLight.current.position.y, 4 - pointerY * 1.8 + sceneD * 1.8, 0.06);
      keyLight.current.intensity = THREE.MathUtils.lerp(keyLight.current.intensity, 4.2 + sceneB * 1.4 + sceneD * 2.6, 0.06);
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <spotLight ref={keyLight} color="#f2c98a" position={[-3, 4, 5]} intensity={4.2} angle={0.42} penumbra={0.86} castShadow />
      <pointLight color="#00e5ff" position={[3.2, 0.4, 3]} intensity={1.7} distance={7} />
      <pointLight color="#ff2d7a" position={[-3.4, -1.2, 2.7]} intensity={1.35} distance={7} />
      <Float floatIntensity={0.3} rotationIntensity={0.18} speed={1.15}>
        <group ref={group} castShadow>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[1.22, 1.16, 0.22, 192, 1, false]} />
            <meshPhysicalMaterial color="#15100e" metalness={0.78} roughness={0.3} clearcoat={1} clearcoatRoughness={0.18} />
          </mesh>
          <mesh position={[0, 0.118, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.02, 1.02, 0.034, 192]} />
            <meshPhysicalMaterial color="#2a1712" metalness={0.48} roughness={0.2} clearcoat={1} clearcoatRoughness={0.12} />
          </mesh>
          <mesh position={[0, 0.145, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.92, 0.008, 10, 220]} />
            <meshBasicMaterial color="#00e5ff" transparent opacity={0.68} />
          </mesh>
          <mesh position={[0, 0.158, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.62, 0.005, 8, 180]} />
            <meshBasicMaterial color="#ff2d7a" transparent opacity={0.42} />
          </mesh>
          <mesh position={[0, 0.17, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.28, 0.004, 8, 140]} />
            <meshBasicMaterial color="#ffd34d" transparent opacity={0.5} />
          </mesh>
          {Array.from({ length: 64 }).map((_, index) => {
            const angle = (index / 64) * Math.PI * 2;
            const outer = index % 4 === 0;
            return (
              <mesh key={index} position={[Math.cos(angle) * 1.06, 0.17, Math.sin(angle) * 1.06]} rotation={[Math.PI / 2, 0, angle]}>
                <boxGeometry args={[outer ? 0.018 : 0.01, 0.002, outer ? 0.14 : 0.075]} />
                <meshBasicMaterial color={outer ? "#ffd34d" : "#ede0cf"} transparent opacity={outer ? 0.7 : 0.28} />
              </mesh>
            );
          })}
        </group>
      </Float>
    </>
  );
}

function TechnicalLabels({ progress }: { progress: number }) {
  const opacity = THREE.MathUtils.smoothstep(progress, 0.14, 0.34) * (1 - THREE.MathUtils.smoothstep(progress, 0.55, 0.68));

  return (
    <Html fullscreen>
      <div className="pointer-events-none absolute inset-0" style={{ opacity }}>
        <div className="absolute left-1/2 top-1/2 h-[46vmin] w-[46vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-parchment/18" />
        <div className="dotted-ring absolute left-1/2 top-1/2 h-[58vmin] w-[58vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60" />
        <div className="absolute left-[18vw] top-[31vh] w-48 border-t border-parchment/28">
          <span className="absolute -top-8 font-mono text-[10px] tracking-[0.28em] text-parchment/58">AMBIENT INPUT FIELD</span>
        </div>
        <div className="absolute right-[18vw] top-[58vh] w-52 border-t border-parchment/28">
          <span className="absolute -top-8 right-0 font-mono text-[10px] tracking-[0.28em] text-parchment/58">DISC RESPONSE CHANNEL</span>
        </div>
      </div>
    </Html>
  );
}

function ProductScene({ state }: { state: SceneState }) {
  return (
    <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 0.52, 6.3], fov: 38 }} gl={{ antialias: true, alpha: true }}>
      <color attach="background" args={["#050302"]} />
      <fog attach="fog" args={["#050302", 6, 12]} />
      <AiDisc state={state} />
      <TechnicalLabels progress={state.progress} />
      <Environment preset="warehouse" />
    </Canvas>
  );
}

function WordHero() {
  return (
    <h1 className="max-w-[7ch] text-[clamp(4.5rem,11vw,11.5rem)] font-semibold uppercase leading-[0.78] tracking-normal text-parchment">
      {["NOT", "JUST", "A", "DISC."].map((word) => (
        <span key={word} className="hero-word block overflow-hidden">
          <span className="block">{word}</span>
        </span>
      ))}
    </h1>
  );
}

function InterfaceOverlays({ progress }: { progress: number }) {
  const technicalOpacity = Math.min(1, Math.max(0, (progress - 0.12) / 0.22)) * (1 - Math.min(1, Math.max(0, (progress - 0.66) / 0.12)));
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      <div className="technical-grid absolute inset-0 transition-opacity duration-700" style={{ opacity: technicalOpacity * 0.65 }} />
      <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 gap-3 md:grid" style={{ opacity: technicalOpacity }}>
        {sceneNotes.map((note) => (
          <div key={note.id} className="w-48 border-l border-parchment/16 py-3 pl-4 font-mono text-[10px] uppercase tracking-[0.24em]">
            <div className="text-parchment/34">{note.id} / {note.label}</div>
            <div className="mt-2 text-brass/80">{note.value}</div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-[18vh] left-1/2 h-px w-[62vw] -translate-x-1/2 hairline" style={{ opacity: technicalOpacity }} />
      <div className="absolute bottom-[12vh] right-8 hidden font-mono text-[10px] uppercase tracking-[0.32em] text-parchment/42 md:block" style={{ opacity: 1 - Math.min(1, Math.max(0, (progress - 0.78) / 0.08)) }}>
        Scroll to continue
      </div>
    </div>
  );
}

function SceneCopy({ progress }: { progress: number }) {
  const chapters = useMemo(
    () => [
      { start: 0.12, end: 0.3, eyebrow: "SCENE 02", text: "Wireframe logic maps the listening field." },
      { start: 0.34, end: 0.52, eyebrow: "SCENE 03", text: "The camera studies the edge, wake ring, and voice surface." },
      { start: 0.58, end: 0.78, eyebrow: "SCENE 05", text: "The disc isolates itself as a focused AI surface." },
      { start: 0.76, end: 0.9, eyebrow: "SCENE 06", text: "The disc becomes a quiet AI control surface." }
    ],
    []
  );

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[18vh] z-30 flex justify-center px-6">
      {chapters.map((chapter) => {
        const intro = Math.min(1, Math.max(0, (progress - chapter.start) / 0.05));
        const outro = 1 - Math.min(1, Math.max(0, (progress - chapter.end) / 0.05));
        const opacity = intro * outro;
        return (
          <div key={chapter.eyebrow} className="absolute max-w-md text-center transition-opacity duration-300" style={{ opacity }}>
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-brass/72">{chapter.eyebrow}</p>
            <p className="mt-4 text-xl leading-tight text-parchment/74 md:text-3xl">{chapter.text}</p>
          </div>
        );
      })}
    </div>
  );
}

export default function OcenaSmartSolution() {
  useLenis();
  const pointer = usePointer();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);
  const [finalProgress, setFinalProgress] = useState(0);
  const contactRef = useRef<HTMLElement>(null);
  const finalStage = Math.min(finalPanels.length - 1, Math.max(0, Math.floor(finalProgress * finalPanels.length)));
  const activePanel = finalPanels[finalStage];
  const state = useMemo(() => ({ progress, phase, pointer, finalProgress }), [progress, phase, pointer, finalProgress]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-word > span",
        { yPercent: 112, opacity: 0, filter: "blur(16px)" },
        { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 1.25, stagger: 0.12, ease: "power4.out", delay: 0.28 }
      );

      gsap.fromTo(
        ".slow-reveal",
        { y: 28, opacity: 0, filter: "blur(10px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.15, ease: "power3.out", delay: 0.72 }
      );

      gsap.to(".background-warmth", {
        opacity: 0.62,
        scale: 1.18,
        scrollTrigger: {
          trigger: ".film-timeline",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.4
        }
      });
    });

    const onScroll = () => {
      const max = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      const next = Math.min(window.scrollY / max, 1);
      setProgress(next);
      setPhase(Math.min(5, Math.floor(next * 6)));

      const finalSection = contactRef.current;
      if (finalSection) {
        const rect = finalSection.getBoundingClientRect();
        const scrollable = Math.max(rect.height - window.innerHeight, 1);
        setFinalProgress(Math.min(1, Math.max(0, -rect.top / scrollable)));
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      ctx.revert();
    };
  }, []);

  return (
    <main className="film-timeline relative min-h-[620vh] overflow-hidden bg-void text-parchment">
      <div className="film-grain" />
      <CustomCursor pointer={pointer} />
      <div className="background-warmth pointer-events-none fixed left-1/2 top-[18%] z-0 h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-copper/10 opacity-25 blur-3xl" />

      <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-5 py-5 md:px-8">
        <a href="#intro" className="font-mono text-[10px] uppercase tracking-[0.38em] text-parchment/62">OCENA SMART SOLUTIONS</a>
        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <MagneticLink key={item} href={`#${item.toLowerCase()}`}>{item}</MagneticLink>
          ))}
        </nav>
      </header>

      <div className="fixed inset-0 z-10">
        <ProductScene state={state} />
      </div>
      <InterfaceOverlays progress={progress} />
      <SceneCopy progress={progress} />

      <section id="intro" className="relative z-30 grid min-h-screen grid-cols-1 px-6 pt-[19vh] md:grid-cols-[0.8fr_1fr_0.72fr] md:px-10">
        <div className="self-start">
          <WordHero />
        </div>
        <div />
        <div className="slow-reveal max-w-xs self-start pt-2 text-sm leading-7 text-parchment/52 md:justify-self-end">
A minimal AI disc staged like a product film. Slow camera motion, measured overlays, and reactive light turn the surface into the interface.
        </div>
        <div className="slow-reveal absolute bottom-8 left-6 font-mono text-[10px] uppercase tracking-[0.32em] text-parchment/38 md:left-10">
          00:00:01 / isolated product
        </div>
      </section>

      <section id="features" className="relative z-30 min-h-screen px-6 py-[34vh] md:px-10">
        <div className="ml-auto max-w-sm">
          <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-brass/74">FEATURES</p>
          <h2 className="mt-5 text-4xl leading-[0.95] text-parchment/86 md:text-6xl">A clean disc treated as engineered presence.</h2>
        </div>
      </section>

      <section id="product" className="relative z-30 min-h-screen px-6 py-[30vh] md:px-10">
        <div className="max-w-sm">
          <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-brass/74">PRODUCT</p>
          <h2 className="mt-5 text-4xl leading-[0.95] text-parchment/86 md:text-6xl">Tap the disc, speak naturally, stay in flow.</h2>
        </div>
      </section>

      <section className="relative z-30 min-h-screen px-6 py-[34vh] md:px-10">
        <div className="ml-auto max-w-md text-right">
          <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-brass/74">UTILITY</p>
          <h2 className="mt-5 text-4xl leading-[0.95] text-parchment/86 md:text-6xl">Wake ring, surface glow, quiet response. Nothing else needs to shout.</h2>
        </div>
      </section>

      <section ref={contactRef} id="contact" className="relative z-40 min-h-[520vh] overflow-visible px-6 text-parchment md:px-10">
        <div className="sticky top-0 flex min-h-screen items-center py-20">
          <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#060302]/90">
            <div className="absolute left-[-12vw] top-[10vh] h-[36vw] w-[36vw] rounded-full bg-[#00e5ff]/20 blur-3xl" />
            <div className="absolute right-[-8vw] top-[18vh] h-[32vw] w-[32vw] rounded-full bg-[#ff2d7a]/18 blur-3xl" />
            <div className="absolute bottom-[-10vh] left-[32vw] h-[30vw] w-[30vw] rounded-full bg-[#ffd34d]/16 blur-3xl" />
          </div>

          <div className="relative h-[76vh] w-full">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-parchment/8 bg-[#120806]/30 shadow-[0_80px_180px_rgba(0,0,0,0.5)]" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8" />

            <motion.div
              key={activePanel.eyebrow}
              initial={{ opacity: 0, y: "-42%", scale: 0.96, filter: "blur(14px)" }}
              animate={{ opacity: 1, y: "-50%", scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={
                "absolute top-1/2 z-50 w-full max-w-[39rem] rounded-[8px] border border-white/12 bg-[#120b08]/88 p-7 shadow-cinematic backdrop-blur-2xl md:p-9 " +
                (activePanel.side === "left" ? "left-0 text-left" : activePanel.side === "right" ? "right-0 text-right" : "left-1/2 -translate-x-1/2 text-center")
              }
              style={{ boxShadow: "0 34px 140px " + activePanel.shadow }}
            >
              <div className="mb-6 flex items-center justify-between gap-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.32em]" style={{ color: activePanel.color }}>{activePanel.eyebrow}</p>
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: activePanel.color, boxShadow: "0 0 34px " + activePanel.color }} />
              </div>
              <h2 className="text-4xl font-medium uppercase leading-[0.9] text-parchment md:text-6xl">{activePanel.title}</h2>
              <p className={(activePanel.side === "center" ? "mx-auto " : activePanel.side === "right" ? "ml-auto " : "") + "mt-6 max-w-md text-base leading-7 text-parchment/66"}>{activePanel.copy}</p>
            </motion.div>

            <div className="absolute bottom-0 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-full border border-white/10 bg-[#120b08]/72 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-parchment/38 backdrop-blur-xl">
              {finalPanels.map((panel, index) => (
                <span key={panel.eyebrow} className={index === finalStage ? "text-parchment" : "text-parchment/28"}>0{index + 1}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
