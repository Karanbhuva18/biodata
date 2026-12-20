import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building, Home, Trees } from 'lucide-react';
import { biodataConfig, type FamilyAssetItem } from '../data/biodataConfig';
import { SectionHeader } from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const assetIconMap: Record<FamilyAssetItem['icon'], typeof Home> = {
  trees: Trees,
  home: Home,
  building: Building,
};

function AnimatedCounter({ value, unit }: { value: number; unit?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          setDisplayValue(Math.round(obj.val));
        },
      });
    }, el);

    return () => ctx.revert();
  }, [value]);

  return (
    <span ref={ref} className="inline-flex items-baseline gap-2">
      <span className="font-serif text-4xl font-semibold tracking-tight text-[#702C3B] sm:text-5xl">
        {displayValue}
      </span>
      {unit && (
        <span className="font-display text-xl font-semibold text-[#54202E] sm:text-2xl">
          {unit}
        </span>
      )}
    </span>
  );
}

export function FamilyAssets() {
  const { assets } = biodataConfig;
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
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="assets"
      className="scroll-mt-20 bg-[#EDE2D4]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={assets.eyebrow}
          title={assets.heading}
          subtitle={assets.subtitle}
        />

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-3 lg:gap-7"
        >
          {assets.items.map((item) => {
            const Icon = assetIconMap[item.icon];

            return (
              <article
                key={item.id}
                className="flex flex-col items-center rounded-3xl border border-[#C5A46D]/40 bg-[#FFF8EE] p-7 text-center shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C5A46D]/35 bg-[#F4D5C4]/45 text-[#702C3B]">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="mt-5">
                  <AnimatedCounter value={item.count} unit={item.unit} />
                </div>

                <h3 className="mt-2 font-serif text-lg font-semibold text-[#54202E] sm:text-xl">
                  {item.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#664951] sm:text-sm">
                  {item.subtitle}
                </p>
              </article>
            );
          })}
        </div>

        {/* Total Property Summary Pill */}
        <div className="mt-6 flex justify-center sm:mt-8">
          <p className="rounded-full border border-[#C5A46D]/50 bg-[#FFF8EE] px-5 py-2.5 text-center text-xs font-medium text-[#54202E] shadow-2xs sm:text-sm">
            {assets.summaryLine}
          </p>
        </div>
      </div>
    </section>
  );
}
