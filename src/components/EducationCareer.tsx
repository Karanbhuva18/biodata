import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { biodataConfig } from '../data/biodataConfig';
import { WalkCycleSprite } from './WalkCycleSprite';

gsap.registerPlugin(ScrollTrigger);

export function EducationCareer() {
  const { journey, fullName } = biodataConfig;
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setActiveIndex(journey.milestones.length - 1);
      setFrameIndex(5);
      return;
    }

    const ctx = gsap.context(() => {
      const isPinned = window.innerWidth >= 640;
      ScrollTrigger.create({
        trigger: section,
        start: isPinned ? 'top top' : 'top 75%',
        end: isPinned ? 'bottom bottom' : 'bottom 40%',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          const count = journey.milestones.length;
          const idx = Math.min(count - 1, Math.floor(p * count * 0.99));
          setActiveIndex(idx);

          // Continuous 8-frame stride cycle synchronized to horizontal travel (~3.6 loops = 29 steps)
          const nextFrame = Math.floor(p * 29) % 8;
          setFrameIndex(nextFrame);

          if (progressLineRef.current) {
            gsap.set(progressLineRef.current, { scaleX: p });
          }
          if (walkerRef.current) {
            gsap.set(walkerRef.current, { left: `${5 + p * 85}%` });
          }
        },
      });
    }, section);

    return () => ctx.revert();
  }, [journey.milestones.length]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="print-reset-height relative bg-[#FFF8EE] py-14 sm:h-[260vh] sm:py-0"
    >
      {/* Pinned Scroll Theater (~260vh on sm+, natural flow on <640px) */}
      <div className="print-reset-height flex items-center overflow-hidden sm:sticky sm:top-16 sm:min-h-[calc(100svh-4rem)] sm:pt-8 sm:pb-20">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#C5A46D]/35 bg-[#FFFFFF] p-6 shadow-xs sm:p-10 lg:p-12">
            {/* Header */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
                  {journey.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold italic text-[#702C3B] sm:text-5xl">
                  {journey.heading}
                </h2>
              </div>
              <p className="max-w-sm text-xs text-[#664951] sm:text-right sm:text-sm">
                {journey.subtitle}
              </p>
            </div>

            {/* Interactive Walking Track + 8-Frame Miniature Sprite (~115px-125px tall) */}
            <div className="relative mt-10 sm:mt-14">
              <div className="no-print relative h-[118px] sm:h-[128px]">
                <div
                  ref={walkerRef}
                  style={{ left: '5%' }}
                  className="absolute bottom-0 -translate-x-1/2 will-change-[left]"
                >
                  <WalkCycleSprite
                    frameIndex={frameIndex}
                    alt={`${fullName} walking along timeline`}
                    className="h-[115px] sm:h-[125px]"
                  />
                </div>
              </div>

              {/* Horizontal Hairline & Active Progress Fill */}
              <div className="relative h-[2px] w-full bg-[#EDE2D4]">
                <div
                  ref={progressLineRef}
                  style={{ transform: 'scaleX(0)' }}
                  className="h-full w-full origin-left bg-[#702C3B]"
                />
              </div>

              {/* 4 Milestone Nodes */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {journey.milestones.map((milestone, index) => {
                  const isPassed = index <= activeIndex;
                  return (
                    <div
                      key={milestone.id}
                      className={`relative pt-2 transition-all duration-500 print:opacity-100 ${
                        isPassed ? 'opacity-100' : 'opacity-35'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`-mt-9 mb-4 hidden h-4 w-4 rounded-full border-2 transition-colors duration-300 lg:block ${
                          isPassed
                            ? 'border-[#54202E] bg-[#54202E]'
                            : 'border-[#C5A46D] bg-[#FFF8EE]'
                        }`}
                      />

                      <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C5A46D] uppercase">
                        {milestone.period}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-[#54202E] sm:text-xl">
                        {milestone.title}
                      </h3>
                      <p className="text-xs font-medium text-[#702C3B]">
                        {milestone.subtitle}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#664951] sm:text-sm">
                        {milestone.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="no-print mt-6 text-center text-[11px] font-medium tracking-[0.18em] text-[#C5A46D] uppercase">
              Keep scrolling to walk through the timeline ↓
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
