import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Check, ChevronDown } from 'lucide-react';
import { biodataConfig } from '../data/biodataConfig';
import { images } from '../data/images';
import { CornerMotif, MandalaAccent } from './Motifs';
import { WalkCycleSprite } from './WalkCycleSprite';

gsap.registerPlugin(ScrollTrigger);

const RESTING_STAND_FRAME = 5;

export function Hero() {
  const { hero, fullName } = biodataConfig;
  const { polaroids } = images;

  const sectionRef = useRef<HTMLElement>(null);
  const teaserRef = useRef<HTMLParagraphElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const walkerWrapRef = useRef<HTMLDivElement>(null);
  const leftRevealRef = useRef<HTMLDivElement>(null);
  const rightRevealRef = useRef<HTMLDivElement>(null);

  const [frameIndex, setFrameIndex] = useState(0);

  const handleScrollHintClick = () => {
    window.scrollTo({
      top: Math.round(window.innerHeight * 1.45),
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setFrameIndex(RESTING_STAND_FRAME);
      if (walkerWrapRef.current) gsap.set(walkerWrapRef.current, { x: 0, opacity: 1 });
      if (leftRevealRef.current) gsap.set(leftRevealRef.current, { opacity: 1, y: 0 });
      if (rightRevealRef.current) gsap.set(rightRevealRef.current, { opacity: 1, x: 0 });
      if (teaserRef.current) gsap.set(teaserRef.current, { opacity: 0 });
      if (scrollHintRef.current) gsap.set(scrollHintRef.current, { opacity: 0 });
      return;
    }

    const mm = gsap.matchMedia();

    // Desktop & Tablet (md: >= 768px): Strict 3-column horizontal h-screen pinned for 300vh
    mm.add('(min-width: 768px)', () => {
      // Initial 0% state: hide left details & right block, position sprite off-screen left
      gsap.set(leftRevealRef.current, { opacity: 0, y: 30 });
      gsap.set(rightRevealRef.current, { opacity: 0, x: 30 });
      gsap.set(teaserRef.current, { opacity: 1, y: 0 });
      gsap.set(scrollHintRef.current, { opacity: 1, y: 0 });
      gsap.set(walkerWrapRef.current, { x: '-60vw' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.55) {
              const walkP = p / 0.55;
              const nextFrame = Math.floor(walkP * 21) % 8;
              setFrameIndex(nextFrame);
            } else {
              setFrameIndex(RESTING_STAND_FRAME);
            }
          },
        },
      });

      // 0% -> 55%: Walk sprite smoothly from -60vw to dead center (0vw)
      tl.fromTo(
        walkerWrapRef.current,
        { x: '-60vw' },
        { x: '0vw', duration: 0.55, ease: 'none' },
        0
      );

      // Teaser & scroll hint fade out cleanly as character arrives
      tl.fromTo(
        teaserRef.current,
        { opacity: 1, y: 0 },
        { opacity: 0, y: -10, duration: 0.2, ease: 'power1.out' },
        0.3
      );
      tl.fromTo(
        scrollHintRef.current,
        { opacity: 1, y: 0, visibility: 'visible', pointerEvents: 'auto' },
        {
          opacity: 0,
          y: 12,
          pointerEvents: 'none',
          duration: 0.18,
          ease: 'power1.out',
        },
        0.18
      );
      tl.set(scrollHintRef.current, { visibility: 'hidden' }, 0.36);

      // 55% -> 82%: Simultaneously reveal Left column (up) & Right column (from right)
      tl.fromTo(
        leftRevealRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out' },
        0.55
      );

      tl.fromTo(
        rightRevealRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.26, ease: 'power2.out' },
        0.55
      );

      // Hold final revealed state cleanly from 81% -> 100%
      tl.to({}, { duration: 0.19 }, 0.81);
    });

    // Mobile (< 768px): Stacked layout with scroll-scrubbed walk entry into center
    mm.add('(max-width: 767px)', () => {
      gsap.set(leftRevealRef.current, { opacity: 1, y: 0 });
      gsap.set(rightRevealRef.current, { opacity: 1, x: 0 });
      gsap.set(teaserRef.current, { opacity: 0 });
      gsap.set(scrollHintRef.current, { opacity: 0, display: 'none' });

      ScrollTrigger.create({
        trigger: section,
        start: 'top 80%',
        end: 'center center',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (p < 0.85) {
            const nextFrame = Math.floor((p / 0.85) * 13) % 8;
            setFrameIndex(nextFrame);
          } else {
            setFrameIndex(RESTING_STAND_FRAME);
          }
        },
      });

      gsap.fromTo(
        walkerWrapRef.current,
        { x: '-35vw', opacity: 0.9 },
        {
          x: '0vw',
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 20%',
            scrub: true,
          },
        }
      );
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="print-reset-height relative flex min-h-screen w-full items-center overflow-hidden bg-[#FFF8EE] pt-20 pb-20 md:h-screen md:min-h-0 md:pt-20 md:pb-16"
    >
      {/* Decorative Background Motifs (pointer-events-none) */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute -top-10 -right-12 h-52 w-52 text-[#C5A46D]/20 sm:h-72 sm:w-72"
      >
        <MandalaAccent className="h-full w-full" />
      </div>
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 text-[#702C3B]/10 sm:h-64 sm:w-64"
      >
        <MandalaAccent className="h-full w-full" />
      </div>

      {/* Main 3-Column Editorial Container (strictly horizontal side-by-side on md+) */}
      <div className="relative mx-auto flex h-full w-full max-w-6xl items-center px-4 sm:px-6 lg:px-8">
        <div className="relative flex w-full flex-col items-center justify-between gap-8 rounded-3xl border border-[#C5A46D]/35 bg-gradient-to-br from-[#FFFFFF] via-[#FFF8EE] to-[#F4D5C4]/25 p-5 shadow-[0_14px_45px_-20px_rgba(112,44,59,0.18)] md:h-[min(78vh,620px)] md:flex-row md:items-stretch md:gap-4 md:p-8 lg:p-10">
          <CornerMotif className="pointer-events-none absolute top-3 left-3 h-9 w-9 text-[#C5A46D] sm:top-5 sm:left-5 sm:h-12 sm:w-12" />
          <CornerMotif className="pointer-events-none absolute right-3 bottom-3 h-9 w-9 rotate-180 text-[#C5A46D] sm:right-5 sm:bottom-5 sm:h-12 sm:w-12" />

          {/* Center Scroll Hint visible at 0% scroll (fades out once visitor scrolls) */}
          <div
            ref={scrollHintRef}
            className="no-print absolute inset-0 z-30 hidden flex-col items-center justify-center md:flex"
          >
            <button
              type="button"
              onClick={handleScrollHintClick}
              className="group flex cursor-pointer flex-col items-center gap-3 rounded-3xl border border-[#C5A46D]/45 bg-[#FFF8EE]/90 px-7 py-5 text-center shadow-sm backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#702C3B]/50 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#702C3B]"
            >
              {/* Animated Scroll Mouse Icon */}
              <span
                aria-hidden="true"
                className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-[#702C3B]/75 p-1"
              >
                <span className="h-2 w-1 animate-bounce rounded-full bg-[#702C3B]" />
              </span>

              <div>
                <p className="font-serif text-lg font-semibold italic text-[#702C3B]">
                  Scroll down to meet Karan
                </p>
                <p className="mt-0.5 flex items-center justify-center gap-1 text-[11px] font-medium tracking-[0.2em] text-[#C5A46D] uppercase">
                  <span>Keep scrolling</span>
                  <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
                </p>
              </div>
            </button>

            <div className="mt-4 flex items-center gap-1.5 text-[10px] font-medium tracking-[0.22em] text-[#664951]/75 uppercase">
              <ArrowDown className="h-3 w-3 animate-pulse text-[#C5A46D]" />
              <span>Scroll or tap to begin</span>
            </div>
          </div>

          {/* LEFT COLUMN (w-1/3 on md+, text-left): Always-visible Meet + Revealed Identity Block */}
          <div className="z-10 order-2 flex w-full flex-col justify-between text-center md:order-1 md:w-1/3 md:text-left">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C5A46D] uppercase lg:text-[11px]">
                {hero.eyebrow}
              </p>
              <div className="relative mt-1">
                <span className="block font-serif text-5xl leading-none font-semibold italic tracking-tight text-[#702C3B] lg:text-6xl xl:text-[4.25rem]">
                  {hero.displayWord}
                </span>

                {/* Teaser visible at 0% scroll; fades out during walk */}
                <p
                  ref={teaserRef}
                  className="mt-2 hidden font-display text-base italic text-[#664951] md:absolute md:top-full md:left-0 md:block lg:text-lg"
                >
                  {hero.teaser}
                </p>
              </div>
            </div>

            {/* Revealed Left Details (hidden at 0% on md+, fades/slides up after walk) */}
            <div
              ref={leftRevealRef}
              className="mt-5 space-y-3 md:mt-0 print:!opacity-100 print:!transform-none"
            >
              <h1 className="font-serif text-3xl leading-[1.06] font-semibold tracking-tight text-[#54202E] sm:text-4xl lg:text-[2.6rem]">
                <span className="block">{hero.firstLineName}</span>
                <span className="block text-[#702C3B]">{hero.lastLineName}</span>
              </h1>

              <div
                aria-hidden="true"
                className="mx-auto h-px w-12 bg-[#702C3B]/45 md:mx-0"
              />

              <p className="text-xs font-medium tracking-wide text-[#54202E] lg:text-sm">
                {hero.roleAndCity}
              </p>

              <div className="flex justify-center md:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A46D]/65 bg-[#F4D5C4]/40 px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-[#54202E] uppercase lg:text-[10px]">
                  <Check className="h-3 w-3 shrink-0 text-[#702C3B]" strokeWidth={2.5} />
                  <span>{hero.badge}</span>
                </span>
              </div>

              <p className="font-display text-base italic leading-snug text-[#664951] lg:text-lg">
                “{hero.tagline}”
              </p>
            </div>
          </div>

          {/* CENTER COLUMN (w-1/3 on md+, dead-center standing above Save PDF pill) */}
          <div className="z-20 order-1 flex w-full items-end justify-center md:order-2 md:w-1/3">
            <div
              ref={walkerWrapRef}
              className="flex items-end justify-center will-change-transform"
            >
              <WalkCycleSprite
                frameIndex={frameIndex}
                alt={`${fullName} walking animation`}
                className="h-[195px] sm:h-[240px] md:h-[270px] lg:h-[325px]"
              />
            </div>
          </div>

          {/* RIGHT COLUMN (w-1/3 on md+, text-right): Revealed Polaroids + Bio Quote */}
          <div
            ref={rightRevealRef}
            className="z-10 order-3 flex w-full flex-col items-center justify-between gap-6 text-center md:w-1/3 md:items-end md:text-right print:!opacity-100 print:!transform-none"
          >
            {/* Top Right: SIDE QUESTS + Tilted Overlapping Polaroids */}
            <div className="flex flex-col items-center md:items-end">
              <p className="text-[10px] font-semibold tracking-[0.24em] text-[#C5A46D] uppercase">
                {hero.sideQuestsLabel}
              </p>
              <div
                aria-hidden="true"
                className="mt-1.5 h-px w-12 bg-[#C5A46D]/65"
              />

              <div className="mt-4 flex items-center justify-center md:justify-end">
                {polaroids.map((card, i) => (
                  <div
                    key={card.title}
                    className={`w-24 rounded-xl border border-[#FFFFFF] bg-[#FFFFFF] p-1.5 shadow-[0_14px_30px_-10px_rgba(84,32,46,0.28)] ring-1 ring-[#C5A46D]/30 transition-transform duration-300 hover:z-20 hover:rotate-0 lg:w-28 xl:w-32 ${
                      i === 0
                        ? 'z-10 -mr-4 -rotate-6'
                        : 'z-0 translate-y-3 rotate-4'
                    }`}
                  >
                    <div className="aspect-square overflow-hidden rounded-lg bg-[#EDE2D4]">
                      <img
                        src={card.src}
                        alt={card.alt}
                        style={{ objectPosition: card.objectPosition }}
                        className={`h-full w-full object-cover ${
                          card.imageScaleClass ?? ''
                        }`}
                      />
                    </div>
                    <p className="mt-1.5 text-center font-display text-[11px] font-semibold italic text-[#54202E] lg:text-xs">
                      {card.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Right: Intro Quote Block */}
            <div className="max-w-xs">
              <span
                aria-hidden="true"
                className="pointer-events-none block font-serif text-4xl leading-none text-[#C5A46D]/80 select-none"
              >
                “
              </span>
              <p className="-mt-2 font-display text-base leading-relaxed italic text-[#54202E] lg:text-lg lg:leading-relaxed">
                {hero.introQuote}
              </p>
              <p className="mt-3 text-[10px] font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
                {hero.quoteAttribution}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
