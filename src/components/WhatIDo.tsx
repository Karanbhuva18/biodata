import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  GraduationCap,
  IndianRupee,
  MapPin,
} from 'lucide-react';
import { biodataConfig } from '../data/biodataConfig';
import { ScrollytellingCharacter } from './ScrollytellingCharacter';

gsap.registerPlugin(ScrollTrigger);

export function WhatIDo() {
  const { whatIDo } = biodataConfig;
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const overlapCharRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        cardRef.current,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 74%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        overlapCharRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.18,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 74%',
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
      id="career"
      className="scroll-mt-20 overflow-hidden bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Career Editorial Summary + Education/Income Details */}
          <div ref={leftRef} className="min-w-0 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
              {whatIDo.eyebrow} — {whatIDo.sectionTitle}
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#54202E] sm:text-5xl">
              {whatIDo.heading}
            </h2>

            <p className="mt-4 font-serif text-2xl italic text-[#702C3B] sm:text-3xl">
              {whatIDo.roleTitle}
            </p>
            <p className="mt-1 text-sm font-medium text-[#664951] sm:text-base">
              {whatIDo.company} · {whatIDo.years}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#54202E]/90 sm:text-base">
              {whatIDo.impactSummary}
            </p>

            {/* Education & Career Key Pills */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#C5A46D]/35 bg-[#FFF8EE] p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#C5A46D] uppercase">
                  <GraduationCap className="h-3.5 w-3.5 text-[#702C3B]" />
                  <span>Education</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-[#54202E]">
                  {whatIDo.qualification}
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#702C3B]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{whatIDo.qualificationStatus}</span>
                </p>
              </div>

              <div className="rounded-2xl border border-[#C5A46D]/35 bg-[#FFF8EE] p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#C5A46D] uppercase">
                  <Briefcase className="h-3.5 w-3.5 text-[#702C3B]" />
                  <span>Compensation &amp; Base</span>
                </p>
                <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-[#54202E]">
                  <IndianRupee className="h-3.5 w-3.5 text-[#702C3B]" />
                  <span>{whatIDo.monthlyIncome.replace('₹', '')} / month</span>
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-[#664951]">
                  <MapPin className="h-3 w-3 text-[#C5A46D]" />
                  <span>{whatIDo.workLocation}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Dark Minimalist IDE Code Card + Overlapping Character */}
          <div className="relative min-w-0 lg:col-span-7 lg:pl-20">
            {/* Character overlapping left edge of the dark IDE card on desktop */}
            <div
              ref={overlapCharRef}
              className="pointer-events-none relative z-20 mx-auto mb-4 w-40 sm:w-44 lg:absolute lg:top-1/2 lg:left-0 lg:mb-0 lg:w-40 lg:-translate-y-1/2"
            >
              <ScrollytellingCharacter pose="stand" size="medium" className="!w-full" />
            </div>

            <div
              ref={cardRef}
              className="relative z-10 min-w-0 overflow-hidden rounded-3xl border border-[#C5A46D]/35 bg-[#1B0F14] p-5 text-[#FFF8EE] shadow-[0_24px_50px_-20px_rgba(84,32,46,0.45)] sm:p-7 lg:pl-28"
            >
              {/* IDE Window Controls */}
              <div className="flex items-center justify-between border-b border-[#FFF8EE]/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C5A46D]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F4D5C4]/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#702C3B]" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C5A46D]">
                  <Building2 className="h-3 w-3" />
                  biodata.profile.ts
                </span>
              </div>

              {/* Stylized JS Object Code Block */}
              <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-[#F4D5C4] sm:text-xs">
                <code>
                  {whatIDo.codeSnippet.map((line, i) => (
                    <span key={i} className="flex items-start">
                      <span className="mr-3 inline-block w-4 shrink-0 text-right text-[#C5A46D]/45 select-none">
                        {i + 1}
                      </span>
                      <span
                        className={`min-w-0 flex-1 ${
                          i === 0 || i === whatIDo.codeSnippet.length - 1
                            ? 'text-[#C5A46D]'
                            : 'text-[#FFF8EE]'
                        }`}
                      >
                        {line}
                      </span>
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
