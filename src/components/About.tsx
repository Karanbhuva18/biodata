import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { biodataConfig, isPlaceholderValue } from '../data/biodataConfig';
import { LiveAge } from './LiveAge';
import { ScrollytellingCharacter } from './ScrollytellingCharacter';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const { whoAmI, fullName } = biodataConfig;
  const sectionRef = useRef<HTMLElement>(null);
  const charRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        charRef.current,
        { x: -28, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        headingRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        statsRef.current?.children ? Array.from(statsRef.current.children) : [],
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-20 overflow-hidden bg-[#FFF8EE] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Card Container with Generous Padding (No Image Background) */}
        <div className="rounded-3xl border border-[#C5A46D]/35 bg-gradient-to-br from-[#FFFFFF] via-[#FFF8EE] to-[#F4D5C4]/25 p-6 shadow-[0_14px_45px_-24px_rgba(112,44,59,0.2)] sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Bounded Portrait Card (No Overlap) */}
            <div
              ref={charRef}
              className="flex justify-center lg:col-span-4 lg:justify-start"
            >
              <ScrollytellingCharacter pose="gesture-right" size="medium" />
            </div>

            {/* Right: Giant Editorial Heading + Story + 2x3 Metadata Grid */}
            <div ref={headingRef} className="min-w-0 lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
                {whoAmI.eyebrow} — {whoAmI.sectionHeading}
              </p>

              <h2 className="mt-2 font-serif text-4xl leading-none font-semibold text-[#54202E] sm:text-5xl lg:text-6xl">
                {whoAmI.prefix}{' '}
                <span className="italic text-[#702C3B]">{whoAmI.displayWord}</span>
              </h2>

              <p className="mt-5 font-serif text-xl font-semibold text-[#702C3B] sm:text-2xl">
                {whoAmI.greetingPrefix} {fullName}.
              </p>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#54202E]/90 sm:text-base sm:leading-relaxed">
                {whoAmI.story}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {whoAmI.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#C5A46D]/45 bg-[#FFF8EE] px-3.5 py-1 text-xs font-medium text-[#702C3B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Crisp 2x3 Metadata Grid */}
              <div
                ref={statsRef}
                className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4"
              >
                {whoAmI.statsGrid.map((item) => {
                  const isLiveAge = item.value === 'LIVE_AGE';
                  const isPlaceholder = !isLiveAge && isPlaceholderValue(item.value);
                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#C5A46D]/35 bg-[#FFFFFF] p-4 shadow-2xs"
                    >
                      <p className="text-[10px] font-semibold tracking-[0.18em] text-[#C5A46D] uppercase">
                        {item.label}
                      </p>
                      <p
                        className={`mt-1 break-words text-sm sm:text-base ${
                          isPlaceholder
                            ? 'italic text-[#664951]/80'
                            : 'font-semibold text-[#54202E]'
                        }`}
                      >
                        {isLiveAge ? <LiveAge compact /> : item.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
