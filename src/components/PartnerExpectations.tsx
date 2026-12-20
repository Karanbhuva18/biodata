import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { biodataConfig } from '../data/biodataConfig';
import { CornerMotif, LotusDivider } from './Motifs';
import { SectionHeader } from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function PartnerExpectations() {
  const { expectations } = biodataConfig;
  const pillarsRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (pillarsRef.current) {
        gsap.fromTo(
          Array.from(pillarsRef.current.children),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: pillarsRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: quoteRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="expectations"
      className="scroll-mt-20 bg-[#FFF8EE] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={expectations.eyebrow}
          title={expectations.heading}
        />

        <div
          ref={pillarsRef}
          className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {expectations.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-2xl border border-[#C5A46D]/35 bg-[#FFFFFF] p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C5A46D]">
                {pillar.number}
              </p>
              <h3 className="mt-2 font-serif text-lg font-semibold italic text-[#702C3B]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#664951]">
                {pillar.note}
              </p>
            </div>
          ))}
        </div>

        <div
          ref={quoteRef}
          className="relative mx-auto mt-8 max-w-4xl rounded-3xl border border-[#C5A46D]/45 bg-[#FFFFFF] px-6 py-10 text-center shadow-[0_12px_36px_-22px_rgba(112,44,59,0.25)] sm:px-12 sm:py-12"
        >
          <CornerMotif className="pointer-events-none absolute top-3 left-3 h-9 w-9 text-[#C5A46D] sm:top-5 sm:left-5 sm:h-12 sm:w-12" />
          <CornerMotif className="pointer-events-none absolute right-3 bottom-3 h-9 w-9 rotate-180 text-[#C5A46D] sm:right-5 sm:bottom-5 sm:h-12 sm:w-12" />

          <LotusDivider className="mx-auto mb-6 h-7 w-40" />

          <p className="mx-auto max-w-2xl font-display text-xl leading-relaxed font-medium text-[#54202E] sm:text-2xl sm:leading-relaxed">
            “{expectations.description}”
          </p>

          <LotusDivider className="mx-auto mt-6 h-7 w-40" />
        </div>
      </div>
    </section>
  );
}
