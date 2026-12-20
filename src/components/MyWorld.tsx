import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Briefcase,
  Compass,
  Heart,
  Home,
  Music,
  Shield,
  Users,
  Utensils,
} from 'lucide-react';
import { biodataConfig, type WorldOrbitItem } from '../data/biodataConfig';
import { ScrollytellingCharacter } from './ScrollytellingCharacter';
import { SectionHeader } from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const orbitIconMap: Record<WorldOrbitItem['icon'], typeof Music> = {
  music: Music,
  users: Users,
  heart: Heart,
  home: Home,
  shield: Shield,
  briefcase: Briefcase,
  compass: Compass,
  utensils: Utensils,
};

export function MyWorld() {
  const { myWorld } = biodataConfig;
  const sectionRef = useRef<HTMLElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const leftRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightRefs = useRef<(HTMLDivElement | null)[]>([]);

  const leftItems = myWorld.items.filter((i) => i.side === 'left');
  const rightItems = myWorld.items.filter((i) => i.side === 'right');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Radial stagger outward from center character
      gsap.fromTo(
        centerRef.current,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        }
      );

      leftRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { x: 48, opacity: 0, scale: 0.94 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            delay: idx * 0.09,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
              once: true,
            },
          }
        );

        // Subtle continuous scroll parallax
        gsap.to(el, {
          y: (idx % 2 === 0 ? -1 : 1) * 18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

      rightRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { x: -48, opacity: 0, scale: 0.94 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            delay: idx * 0.09,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
              once: true,
            },
          }
        );

        gsap.to(el, {
          y: (idx % 2 === 0 ? 1 : -1) * 18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="world"
      className="relative scroll-mt-20 overflow-hidden bg-[#FFFFFF] py-16 sm:py-20 lg:py-28"
    >
      {/* Oversized ultra-subtle watermark spanning center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <span className="font-serif text-[4.5rem] font-semibold italic tracking-tight text-[#702C3B]/[0.04] select-none sm:text-[8.5rem] lg:text-[12rem]">
          {myWorld.heading}
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={myWorld.eyebrow}
          title={myWorld.heading}
          subtitle={myWorld.subtitle}
        />

        {/* Desktop & Tablet Symmetrical 8-Pillar Orbit */}
        <div className="relative mt-12 hidden items-center gap-6 lg:grid lg:grid-cols-12 lg:gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-20 top-1/2 h-[410px] -translate-y-1/2 rounded-full border border-dashed border-[#C5A46D]/35"
          />

          {/* Left Orbit (Hobbies, Friends, Values, Home) */}
          <div className="relative z-10 col-span-4 space-y-4">
            {leftItems.map((item, idx) => {
              const Icon = orbitIconMap[item.icon];
              const arcOffset =
                idx === 0 || idx === 3 ? 'translate-x-5' : '-translate-x-3';
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    leftRefs.current[idx] = el;
                  }}
                  className={`${arcOffset} rounded-2xl border border-[#C5A46D]/35 bg-[#FFF8EE]/95 p-4 shadow-2xs transition-shadow duration-300 hover:border-[#702C3B]/45 hover:shadow-md`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4D5C4]/65 text-[#702C3B]">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
                        {item.category}
                      </p>
                      <p className="mt-0.5 font-display text-base italic leading-snug text-[#54202E]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Smiling Subject */}
          <div
            ref={centerRef}
            className="relative z-10 col-span-4 flex justify-center"
          >
            <ScrollytellingCharacter pose="smile" size="medium" />
          </div>

          {/* Right Orbit (Family, Career, Travel, Culture) */}
          <div className="relative z-10 col-span-4 space-y-4">
            {rightItems.map((item, idx) => {
              const Icon = orbitIconMap[item.icon];
              const arcOffset =
                idx === 0 || idx === 3 ? '-translate-x-5' : 'translate-x-3';
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    rightRefs.current[idx] = el;
                  }}
                  className={`${arcOffset} rounded-2xl border border-[#C5A46D]/35 bg-[#FFF8EE]/95 p-4 shadow-2xs transition-shadow duration-300 hover:border-[#702C3B]/45 hover:shadow-md`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4D5C4]/65 text-[#702C3B]">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
                        {item.category}
                      </p>
                      <p className="mt-0.5 font-display text-base italic leading-snug text-[#54202E]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Small Tablet Responsive Stacked Orbit */}
        <div className="mt-10 lg:hidden">
          <div className="mb-8 flex justify-center">
            <ScrollytellingCharacter pose="smile" size="medium" />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
            {myWorld.items.map((item) => {
              const Icon = orbitIconMap[item.icon];
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-2xl border border-[#C5A46D]/35 bg-[#FFF8EE] p-4 shadow-2xs"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4D5C4]/65 text-[#702C3B]">
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
                      {item.category}
                    </p>
                    <p className="mt-0.5 font-display text-base italic leading-snug text-[#54202E]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
