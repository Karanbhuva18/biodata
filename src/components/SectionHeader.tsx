import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionHeaderProps) {
  const isCentered = align === 'center';
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}
    >
      <p className="font-display text-sm font-semibold tracking-[0.22em] text-[#C5A46D] uppercase sm:text-base">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#702C3B] sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>

      <div
        className={`mt-4 flex items-center gap-3 ${
          isCentered ? 'justify-center' : 'justify-start'
        }`}
        aria-hidden="true"
      >
        <span className="h-px w-10 bg-[#C5A46D]/60" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A46D]" />
        <span className="h-px w-10 bg-[#C5A46D]/60" />
      </div>

      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-[#664951] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
