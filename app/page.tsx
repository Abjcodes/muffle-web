"use client";

import Image from "next/image";
import { useState, useRef } from "react";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Muffle",
  operatingSystem: "macOS 14.0+",
  applicationCategory: "ProductivityApplication",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "7 day free trial",
  },
  description:
    "Muffle blurs everything except the active window, so that you can focus.",
};

export default function Home() {
  const [hovered, setHovered] = useState(false);
  const interacted = useRef(false);

  const handleEnter = () => { interacted.current = true; setHovered(true); };
  const handleLeave = () => { setHovered(false); };

  const B = ({ children }: { children: string }) => (
    <span className={
      !interacted.current ? "blur-static" :
      hovered ? "blur-out" : "blur-in"
    }>
      {children}
    </span>
  );

  return (
    <>
      <style>{`
        .blur-static { filter: blur(3px); opacity: 0.7; }
        @keyframes blurOut {
          0%   { filter: blur(3px); opacity: 0.7; }
          40%  { opacity: 1; }
          100% { filter: blur(0px); opacity: 1; }
        }
        @keyframes blurIn {
          0%   { filter: blur(0px); opacity: 1; }
          60%  { opacity: 0.7; }
          100% { filter: blur(3px); opacity: 0.7; }
        }
        .blur-out { animation: blurOut 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        .blur-in  { animation: blurIn  0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        @keyframes slidePills {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .slide-pills { display: flex; width: max-content; animation: slidePills 10s linear infinite; }
      `}</style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-[#1a1a1a] text-white font-[family-name:var(--font-jakarta)]">
        <aside
          aria-label="Holiday sale"
          className="sticky top-0 z-50 border-b border-white/10 bg-[#242424] px-4 py-2.5 text-center text-sm font-semibold leading-6 text-white/80"
        >
          <p className="mx-auto max-w-4xl">
            Holiday sale — <span className="text-amber-300">50% off</span>{" "}
            with code{" "}
            <code className="inline-block select-all whitespace-nowrap rounded-md border border-white/15 bg-white/10 px-2 font-mono text-[0.8125rem] text-white">
              HOLIDAY26
            </code>
          </p>
        </aside>

        <div className="max-w-4xl mx-auto px-10 md:px-20">
        {/* Nav */}
        <nav className="pt-8 mb-0">
          <span className="text-base text-white font-semibold tracking-wide">
            Muffle
          </span>
        </nav>

        {/* Hero */}
        <main className="pt-10 pb-0">
          {/* App icon */}
          <div className="mb-10">
            <Image
              src="/icon.png"
              alt="Muffle app icon"
              width={80}
              height={80}
              priority
              className="rounded-[18px]"
            />
          </div>

          {/* Headline */}
          <h1 className="text-[clamp(2.5rem,6vw,4rem)] font-extrabold leading-[1.05] tracking-tight mb-6">
            Let the{" "}
            <span className="inline-block" style={{ filter: "blur(3px)" }}>distractions</span>{" "}
            <em className="not-italic italic font-extrabold">fade</em>
          </h1>

          {/* Subtitle */}
          <p className="text-[clamp(1rem,2.5vw,1.35rem)] text-white/50 font-semibold max-w-xl leading-relaxed mb-10">
            Muffle blurs everything except the active window, helping you stay focused and distraction-free.
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-5">
            <a
              href="https://github.com/Abjcodes/Muffle-releases/releases/download/prod/Muffle.dmg"
              download
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full sm:w-auto px-7 py-4 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-base hover:bg-white/15 transition-all duration-200 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_4px_24px_rgba(0,0,0,0.3)]"
            >
              <svg className="w-4 h-4 mr-2 flex-shrink-0" viewBox="0 0 814 1000" fill="currentColor" aria-hidden="true">
                <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-42.2-150.3-107.4C46.8 790.7 0 663 0 541.8c0-194.3 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z" />
              </svg>
              Download for MacOS
            </a>
            <a
              href="https://apps.microsoft.com/store/detail/9NG65VGT41PP"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center justify-center w-full sm:w-auto px-7 py-4 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-base hover:bg-white/15 transition-all duration-200 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_4px_24px_rgba(0,0,0,0.3)]"
            >
              <svg className="w-4 h-4 mr-2 flex-shrink-0" viewBox="0 0 88 88" fill="currentColor" aria-hidden="true">
                <path d="M0 12.402l35.687-4.86.016 34.423-35.67.203zm35.67 33.529l.028 34.453L.028 75.48.026 45.7zm4.326-39.025L87.314 0v41.527l-47.318.376zm47.329 39.349l-.015 41.34-47.318-6.678-.066-34.739z"/>
              </svg>
              Download for Windows
            </a>
            <span className="text-sm text-white/40">
              7 day free trial&nbsp;·&nbsp;Supported from MacOS 14.0
            </span>
          </div>
        </main>

        {/* Video demo */}
        <div
          className="relative mt-6"
          style={{
            WebkitMaskImage: "radial-gradient(ellipse 80% 85% at 50% 50%, black 40%, transparent 100%)",
            maskImage: "radial-gradient(ellipse 80% 85% at 50% 50%, black 40%, transparent 100%)",
            borderRadius: "1.5rem",
            overflow: "hidden",
          }}
        >
          <video
            src="/demo.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full"
          />
        </div>

        {/* Copy section */}
        <div
          className="mt-16 mb-24"
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          <p className="text-[clamp(1.25rem,3vw,1.75rem)] text-white/80 font-semibold leading-loose">
            <B>You</B> <B>work</B> <B>best</B> <B>when</B> <B>your</B> <B>mind</B> <B>stays</B> <B>on</B> <B>one</B> <B>thing.</B>
            <br />
            <B>But</B> <B>modern</B> <B>desktops</B> <B>constantly</B> <B>compete</B> <B>for</B> your <B>attention.</B>
            <br />
            <B>Every</B> <B>distraction</B> <B>pulls</B> <B>you</B> <B>away.</B>
            <br />
            Attention is <B>precious.</B>
            <br />
            <B>And</B> <B>it&apos;s</B> limited<B>.</B>
            <br />
            <B>Muffle</B> <B>gently</B> <B>fades</B> <B>everything</B> <B>except</B> <B>the</B> <B>window</B> <B>you&apos;re</B> <B>working</B> <B>on.</B>
          </p>
        </div>

        {/* Bento grid */}
        <div className="mt-0 mb-24 grid grid-cols-1 md:grid-cols-2 gap-3">

          {/* Card 1: Shake to toggle — tall (row-span-2) */}
          <div className="md:row-span-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-md p-6 flex flex-col justify-between overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.1),inset_1px_0_0_rgba(255,255,255,0.05),inset_-1px_0_0_rgba(255,255,255,0.03),0_8px_32px_rgba(0,0,0,0.5)]">
            <div>
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center mb-5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4l6.5 18 3-7 7-3z" />
                </svg>
              </div>
              <p className="text-white font-semibold text-base leading-snug mb-1">Shake to toggle</p>
              <p className="text-white/40 text-sm leading-relaxed">Shake your cursor to instantly blur or unblur everything except the active window.</p>
            </div>

            {/* Visual: overlapping windows */}
            <div className="mt-8 flex items-center justify-center" aria-hidden="true">
              <svg width="100%" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <filter id="win-blur" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="3.5" />
                  </filter>
                </defs>

                {/* Background window — blurred & dimmed */}
                <g filter="url(#win-blur)" opacity="0.45">
                  <rect x="6" y="10" width="128" height="96" rx="8" fill="white" fillOpacity="0.08" />
                  <rect x="6" y="10" width="128" height="96" rx="8" stroke="white" strokeOpacity="0.2" strokeWidth="1" />
                  {/* Title bar */}
                  <rect x="6" y="10" width="128" height="22" rx="8" fill="white" fillOpacity="0.06" />
                  <rect x="6" y="28" width="128" height="4" fill="white" fillOpacity="0.04" />
                  {/* Traffic lights */}
                  <circle cx="21" cy="21" r="4" fill="white" fillOpacity="0.25" />
                  <circle cx="33" cy="21" r="4" fill="white" fillOpacity="0.25" />
                  <circle cx="45" cy="21" r="4" fill="white" fillOpacity="0.25" />
                  {/* Content lines */}
                  <rect x="18" y="44" width="80" height="5" rx="2.5" fill="white" fillOpacity="0.3" />
                  <rect x="18" y="57" width="64" height="5" rx="2.5" fill="white" fillOpacity="0.2" />
                  <rect x="18" y="70" width="72" height="5" rx="2.5" fill="white" fillOpacity="0.2" />
                  <rect x="18" y="83" width="48" height="5" rx="2.5" fill="white" fillOpacity="0.15" />
                </g>

                {/* Foreground window — sharp & clear */}
                <g>
                  <rect x="66" y="54" width="128" height="96" rx="8" fill="white" fillOpacity="0.1" />
                  <rect x="66" y="54" width="128" height="96" rx="8" stroke="white" strokeOpacity="0.35" strokeWidth="1" />
                  {/* Title bar */}
                  <rect x="66" y="54" width="128" height="22" rx="8" fill="white" fillOpacity="0.08" />
                  <rect x="66" y="72" width="128" height="4" fill="white" fillOpacity="0.05" />
                  {/* Traffic lights */}
                  <circle cx="81" cy="65" r="4" fill="white" fillOpacity="0.5" />
                  <circle cx="93" cy="65" r="4" fill="white" fillOpacity="0.5" />
                  <circle cx="105" cy="65" r="4" fill="white" fillOpacity="0.5" />
                  {/* Content lines */}
                  <rect x="78" y="88" width="88" height="5" rx="2.5" fill="white" fillOpacity="0.5" />
                  <rect x="78" y="101" width="68" height="5" rx="2.5" fill="white" fillOpacity="0.35" />
                  <rect x="78" y="114" width="76" height="5" rx="2.5" fill="white" fillOpacity="0.35" />
                  <rect x="78" y="127" width="52" height="5" rx="2.5" fill="white" fillOpacity="0.25" />
                </g>
              </svg>
            </div>
          </div>

          {/* Card 2: Blur & dim controls */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-md p-6 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.1),inset_1px_0_0_rgba(255,255,255,0.05),inset_-1px_0_0_rgba(255,255,255,0.03),0_8px_32px_rgba(0,0,0,0.5)]">
            <div>
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center mb-5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="4" y1="8" x2="20" y2="8" />
                  <circle cx="9" cy="8" r="2.5" fill="currentColor" stroke="none" className="text-white/60" />
                  <line x1="4" y1="16" x2="20" y2="16" />
                  <circle cx="15" cy="16" r="2.5" fill="currentColor" stroke="none" className="text-white/60" />
                </svg>
              </div>
              <p className="text-white font-semibold text-base leading-snug mb-1">Blur &amp; dim controls</p>
              <p className="text-white/40 text-sm leading-relaxed">Tune blur intensity and window dim to your taste.</p>
            </div>

            {/* Visual: slider bars */}
            <div className="mt-6 flex flex-col gap-3">
              {[
                { label: "Blur", pct: 68 },
                { label: "Dim", pct: 45 },
              ].map(({ label, pct }) => (
                <div key={label}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-white/30 text-xs font-mono">{label}</span>
                    <span className="text-white/20 text-xs font-mono">{pct}%</span>
                  </div>
                  <div className="relative h-1 rounded-full bg-white/10">
                    <div className="absolute inset-y-0 left-0 rounded-full bg-white/40" style={{ width: `${pct}%` }} />
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white/80 border border-white/20 shadow-sm" style={{ left: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Performance */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-md p-6 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.1),inset_1px_0_0_rgba(255,255,255,0.05),inset_-1px_0_0_rgba(255,255,255,0.03),0_8px_32px_rgba(0,0,0,0.5)]">
            <div>
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center mb-5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <p className="text-white font-semibold text-base leading-snug mb-1">Optimized for performance</p>
              <p className="text-white/40 text-sm leading-relaxed">Built with native swift. Negligible overhead.</p>
            </div>

            {/* Visual: stat */}
            <div className="mt-6">
              <p className="text-white font-extrabold text-4xl tracking-tight leading-none">~0<span className="text-2xl">%</span></p>
              <p className="text-white/30 text-xs font-mono mt-1 tracking-wide">CPU at idle</p>
            </div>
          </div>

        </div>

        {/* Use cases */}
        <div className="mb-16">
          <p className="text-[clamp(1.25rem,3vw,1.75rem)] text-white/80 font-semibold mb-6">Muffle can help you in different ways</p>
          <div className="relative overflow-hidden">
            {/* Left blur fade */}
            <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #1a1a1a 0%, transparent 100%)" }} />
            {/* Right blur fade */}
            <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #1a1a1a 0%, transparent 100%)" }} />
            <div className="flex slide-pills">
              {[0, 1].map((setIdx) => (
                <div key={setIdx} className="flex shrink-0" aria-hidden={setIdx === 1 ? true : undefined}>
                  {["Deep Work & Focus", "ADHD-Friendly Workspace", "Privacy Companion", "Screen Sharing & Presentations", "Reducing Cognitive Load"].map((label, i) => (
                    <span key={i} className="inline-block px-5 py-2 mr-3 rounded-full border border-white/10 bg-white/5 text-white/60 text-sm font-medium">
                      {label}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div id="testimonial" className="mb-16 flex flex-col gap-12 items-center">
          <div className="w-full text-center">
            <p className="text-white/80 text-lg leading-relaxed italic mb-6">
              "I used to constantly get distracted by notifications and other open windows. This app blurs everything out except what I'm working on, and honestly, it's the simplest but most effective productivity hack I've found."
            </p>
            <div>
              <p className="text-white font-semibold">Shishir Jakati</p>
              <p className="text-white/50 text-sm">Co-Founder and CTO, Helium</p>
            </div>
          </div>
          <div className="w-full text-center">
            <p className="text-white/80 text-lg leading-relaxed italic mb-6">
              "It has changed the way I work, from being a super cluttered workspace to as a vibe coder. I can actually think. This tool actually helps me ship faster by removing distractions."
            </p>
            <div>
              <p className="text-white font-semibold">Ethan</p>
              <p className="text-white/50 text-sm">Software Engineer</p>
            </div>
          </div>
          <div className="w-full text-center">
            <p className="text-white/80 text-lg leading-relaxed italic mb-6">
              "I mostly use Muffle during Teams and Google Meet calls. It helps me keep people focused on the window I&rsquo;m presenting instead of everything else happening on my screen. It&rsquo;s lightweight, easy to use, and has become one of those tools that I just keep running in the background every day."
            </p>
            <div>
              <p className="text-white font-semibold">Jacek Godorowski</p>
              <p className="text-white/50 text-sm">CEO @ Raws.app | Firemind.me</p>
            </div>
          </div>
          <div className="w-full text-center">
            <p className="text-white/80 text-lg leading-relaxed italic mb-6">
              "Muffle is simple, stable, and does exactly what it advertises<br />
              efficiently.<br />
              We need more software like this these days."
            </p>
            <div>
              <p className="text-white font-semibold">Basil</p>
              <p className="text-white/50 text-sm">Artist / Software Developer</p>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div id="pricing">
          <div className="flex justify-center">

            {/* Solo card */}
            {/* <div className="relative rounded-2xl border border-white/[0.1] bg-[#1c1c1c] overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.6)]">
              <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,255,255,0.07) 0%, transparent 100%)" }} />

              <div className="relative p-7 flex flex-col h-full">
                <div className="mb-6">
                  <p className="text-white font-bold text-lg leading-tight">Individual</p>
                </div>

                <div className="mb-6">
                  <span className="text-white font-extrabold text-5xl tracking-tight">$7.99</span>
                  <span className="text-white/30 text-sm ml-2">one-time</span>
                </div>

                <a
                  href="https://lattix.lemonsqueezy.com/checkout/buy/1ec654b3-4291-4d4f-a9be-da41075f3b99?logo=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-3.5 rounded-xl bg-white/[0.07] border border-white/[0.1] text-white font-semibold text-sm hover:bg-white/[0.12] transition-all duration-200 mb-6"
                >
                  Buy now
                </a>

                <div className="flex items-center gap-3 mb-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/40 flex-shrink-0" aria-hidden="true">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                  <span className="text-white/70 text-sm"><span className="text-white font-semibold">1 device</span></span>
                </div>

                <div className="my-5 h-px bg-white/10" />

                <ul className="flex flex-col gap-3">
                  {["Unlimited updates", "Lifetime license", "macOS 14.0+"].map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/40 flex-shrink-0" aria-hidden="true">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      <span className="text-white/60 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div> */}

            {/* Pro card */}
            <div className="relative rounded-2xl border border-white/[0.15] bg-[#1c1c1c] overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.6)] w-full">
              {/* top glow — slightly warmer */}
              <div className="absolute top-0 left-0 right-0 h-40 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 70% at 50% -10%, rgba(255,255,255,0.11) 0%, transparent 100%)" }} />

              <div className="relative p-7 flex flex-col h-full">
                {/* header */}
                <div className="mb-6">
                  <p className="text-white font-bold text-lg leading-tight">Pro</p>
                </div>

                {/* price */}
                <div className="mb-6">
                  <span className="text-white font-extrabold text-5xl tracking-tight">$7.99</span>
                  <span className="text-white/30 text-sm ml-1">one-time</span>
                </div>

                {/* CTA */}
                <a
                  href="https://lattix.lemonsqueezy.com/checkout/buy/198fa97a-1d48-43d0-9ed4-1c2f40013431?logo=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-3.5 rounded-xl bg-white/90 text-black font-semibold text-sm hover:bg-white transition-all duration-200 mb-6"
                >
                  Buy now
                </a>

                {/* device count */}
                <div className="flex items-center gap-3 mb-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/40 flex-shrink-0" aria-hidden="true">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                  <span className="text-white/70 text-sm"><span className="text-white font-semibold">2 devices</span></span>
                </div>

                {/* divider */}
                <div className="my-5 h-px bg-white/10" />

                {/* features */}
                <ul className="flex flex-col gap-3">
                  {["Unlimited updates", "Lifetime license", "macOS 14.0+"].map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/40 flex-shrink-0" aria-hidden="true">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      <span className="text-white/60 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>

        </div>{/* end constrained container */}

        {/* Footer */}
        <footer className="relative overflow-hidden">
          {/* Download button */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-8 sm:pt-12 pb-10 relative z-10 px-10 md:px-20">
            <a
              href="https://github.com/Abjcodes/Muffle-releases/releases/download/prod/Muffle.dmg"
              download
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full sm:w-auto px-7 py-4 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-base hover:bg-white/15 transition-all duration-200 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_4px_24px_rgba(0,0,0,0.3)]"
            >
              <svg className="w-4 h-4 mr-2 flex-shrink-0" viewBox="0 0 814 1000" fill="currentColor" aria-hidden="true">
                <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-42.2-150.3-107.4C46.8 790.7 0 663 0 541.8c0-194.3 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z" />
              </svg>
              Download for MacOS
            </a>
            <a
              href="https://apps.microsoft.com/store/detail/9NG65VGT41PP"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center justify-center w-full sm:w-auto px-7 py-4 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-base hover:bg-white/15 transition-all duration-200 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_4px_24px_rgba(0,0,0,0.3)]"
            >
              <svg className="w-4 h-4 mr-2 flex-shrink-0" viewBox="0 0 88 88" fill="currentColor" aria-hidden="true">
                <path d="M0 12.402l35.687-4.86.016 34.423-35.67.203zm35.67 33.529l.028 34.453L.028 75.48.026 45.7zm4.326-39.025L87.314 0v41.527l-47.318.376zm47.329 39.349l-.015 41.34-47.318-6.678-.066-34.739z"/>
              </svg>
              Download for Windows
            </a>
          </div>

          {/* More from the developer */}
          <section
            aria-labelledby="more-from-developer"
            className="mx-auto mb-10 max-w-4xl px-10 md:px-20"
          >
            <div className="border-t border-white/10 pt-6">
              <h2 id="more-from-developer" className="mb-3 text-xs font-medium text-white/60">
                More from the developer
              </h2>
              <a
                href="https://www.lattix.app"
                target="_blank"
                rel="noopener noreferrer"
                className="group -mx-3 flex items-start gap-4 rounded-xl p-3 transition-colors duration-150 hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 sm:items-center"
              >
                <Image
                  src="/lattix.svg"
                  alt=""
                  width={44}
                  height={44}
                  className="shrink-0 rounded-[10px]"
                />
                <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-base font-semibold text-white/90">Lattix</span>
                      <span className="text-xs text-white/60">For macOS</span>
                    </div>
                    <p className="mt-1 max-w-sm text-sm leading-relaxed text-white/60">
                      Launch apps, files, and websites together in your saved layout.
                    </p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap text-sm font-medium text-white/75 transition-colors duration-150 group-hover:text-white">
                    Explore Lattix <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </div>
              </a>
            </div>
          </section>

          {/* MacBase listing */}
          <div className="mx-auto mb-8 max-w-4xl px-10 text-center md:px-20">
            <a
              href="https://macbase.app/apps/muffle?ref=badge"
              target="_blank"
              rel="noopener"
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
            >
              <img
                src="https://macbase.app/badge/featured-on-macbase-dark.svg"
                alt="Muffle is featured on MacBase"
                width="225"
                height="72"
                className="h-[72px] w-auto"
              />
            </a>
          </div>

          {/* Social links */}
          <div className="flex justify-center gap-4 pb-6">
            <a href="https://discord.gg/Y79KZwAz" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/[0.1] transition-all duration-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-label="Discord">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
            </a>
            <a href="mailto:muffleapp@gmail.com" className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/[0.1] transition-all duration-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-label="Email">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>

          {/* Privacy policy */}
          <div className="flex justify-center pb-8">
            <a href="/privacy" className="text-white/20 text-xs hover:text-white/40 transition-colors duration-200">Privacy Policy</a>
          </div>

          {/* Large wordmark — half-cropped with fade */}
          <div className="relative overflow-hidden select-none" style={{ height: "0.55em", fontSize: "clamp(5rem, 22vw, 18rem)" }} aria-hidden="true">
            <p className="text-center font-extrabold leading-none tracking-tight text-white/[0.08]">
              Muffle
            </p>
            {/* fade overlay */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 0%, #1a1a1a 100%)" }} />
          </div>
        </footer>

      </div>
    </>
  );
}
