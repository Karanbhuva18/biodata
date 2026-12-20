import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Compass, Dumbbell, Music } from 'lucide-react';
import { biodataConfig, type HobbyItem } from '../data/biodataConfig';
import { SectionHeader } from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const hobbyIconMap: Record<HobbyItem['icon'], typeof Music> = {
  music: Music,
  compass: Compass,
  bookOpen: BookOpen,
  dumbbell: Dumbbell,
};

const cardTints = [
  'bg-gradient-to-b from-[#F4D5C4]/55 to-[#FFF8EE]',
  'bg-gradient-to-b from-[#EDE2D4]/65 to-[#FFF8EE]',
  'bg-gradient-to-b from-[#F9E5D9]/70 to-[#FFF8EE]',
  'bg-gradient-to-b from-[#F4D5C4]/45 to-[#FFFFFF]',
];

export function Hobbies() {
  const { hobbies } = biodataConfig;
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        Array.from(grid.children),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hobbies"
      className="scroll-mt-20 bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow={hobbies.eyebrow}
              title={hobbies.heading}
              subtitle={hobbies.subtitle}
              align="left"
            />
          </div>

          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8"
          >
            {hobbies.items.map((item, idx) => {
              const Icon = hobbyIconMap[item.icon];

              return (
                <article
                  key={item.id}
                  className={`group flex flex-col justify-between rounded-3xl border border-[#C5A46D]/35 p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C5A46D]/75 hover:shadow-md ${
                    cardTints[idx % cardTints.length]
                  }`}
                >
                  <div>
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#FFFFFF] text-[#702C3B] shadow-xs ring-1 ring-[#C5A46D]/30 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#702C3B] group-hover:text-[#FFF8EE]">
                      <Icon className="h-6 w-6" />
                    </div>

                    <p className="mt-5 text-[11px] font-semibold tracking-[0.18em] text-[#C5A46D] uppercase">
                      {item.subtitle}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold italic text-[#702C3B]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#664951]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
