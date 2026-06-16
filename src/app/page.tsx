
"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <section className="h-screen flex flex-col items-center justify-center">
        <h1 className="hero-title text-[10vw] font-black leading-none">
          CREATIVE
        </h1>

        <h1 className="hero-title text-[10vw] font-black leading-none">
          DEVELOPER
        </h1>

        <p className="text-1xl text-zinc-400 mt-6">Build immersive Preloader using Nextjs & Gsap.</p>

        <a
          href="https://webdevwithabhi.in/" target="_blank"
          className="hero-link bg-white text-black transition-all duration-300 hover:bg-black hover:text-white hover:shadow-[0_0_0_2px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 mt-8 pt-3 px-6 py-3"
        >
          <span className="flip-text">Created By Webdevwithabhi</span>
        </a>
      </section>
      <style jsx>{`
        .flip-button {
          display: inline-block;
          perspective: 800px;
        }

        .flip-text {
          display: inline-block;
          transform-style: preserve-3d;
          transition: transform 0.45s ease;
        }

        .flip-button:hover .flip-text {
          transform: rotateX(360deg);
        }
      `}</style>
    </main>
  );
}