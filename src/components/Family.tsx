import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Briefcase,
  Crown,
  GraduationCap,
  Heart,
  ShieldCheck,
} from 'lucide-react';
import {
  biodataConfig,
  isPlaceholderValue,
  type FamilyMember,
} from '../data/biodataConfig';
import { images } from '../data/images';
import { ArchwayMotif } from './Motifs';
import { SectionHeader } from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const familyIconMap: Record<FamilyMember['icon'], typeof Briefcase> = {
  briefcase: Briefcase,
  heart: Heart,
  graduationCap: GraduationCap,
  crown: Crown,
  shieldCheck: ShieldCheck,
};

export function Family() {
  const { family } = biodataConfig;
  const { traditionalPhoto } = images;
  const bannerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (bannerRef.current) {
        gsap.fromTo(
          bannerRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: bannerRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      if (gridRef.current) {
        gsap.fromTo(
          Array.from(gridRef.current.children),
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 82%',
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
      id="family"
      className="scroll-mt-20 bg-[#FFF8EE] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={family.eyebrow}
          title={family.heading}
          subtitle={family.subtitle}
        />

        {/* Reference-inspired "My people" Heritage Showcase Banner */}
        <div
          ref={bannerRef}
          className="mt-10 grid items-center gap-8 rounded-3xl border border-[#C5A46D]/35 bg-[#FFFFFF] p-6 shadow-xs sm:mt-12 sm:p-9 lg:grid-cols-12"
        >
          <div className="text-center lg:col-span-5 lg:text-left">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
              Heritage &amp; Family
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold italic text-[#702C3B] sm:text-4xl">
              {family.editorialTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#664951] sm:text-base">
              {family.subtitle}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row lg:col-span-7 lg:justify-end">
            <div className="w-36 overflow-hidden rounded-2xl border border-[#C5A46D]/40 bg-[#FFF8EE] p-1.5 shadow-xs sm:w-40">
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-[#EDE2D4]">
                <img
                  src={traditionalPhoto.src}
                  alt={traditionalPhoto.alt}
                  loading="lazy"
                  style={{ objectPosition: traditionalPhoto.objectPosition }}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="w-48 sm:w-56">
              <ArchwayMotif className="h-auto w-full" />
            </div>
          </div>
        </div>

        {/* Family Cards Grid */}
        <div
          ref={gridRef}
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {family.members.map((member, index) => {
            const Icon = familyIconMap[member.icon];
            const isPeachAccent = index % 2 === 1;

            return (
              <article
                key={member.relation}
                className={`group flex flex-col rounded-3xl border border-[#C5A46D]/35 p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                  isPeachAccent
                    ? 'bg-gradient-to-br from-[#FFFFFF] to-[#F4D5C4]/45'
                    : 'bg-[#FFFFFF]'
                }`}
              >
                <div className="flex items-center gap-3.5 border-b border-[#C5A46D]/25 pb-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#702C3B]/10 text-[#702C3B] transition-colors duration-300 group-hover:bg-[#702C3B] group-hover:text-[#FFF8EE]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#702C3B]">
                    {member.relation}
                  </h3>
                </div>

                <dl className="mt-4 flex flex-1 flex-col justify-center space-y-3">
                  {member.details.map((detail) => {
                    const isPlaceholder = isPlaceholderValue(detail.value);
                    return (
                      <div key={detail.label}>
                        <dt className="text-[11px] font-medium tracking-wider text-[#664951] uppercase">
                          {detail.label}
                        </dt>
                        <dd
                          className={`mt-0.5 break-words text-sm sm:text-base ${
                            isPlaceholder
                              ? 'italic text-[#664951]/85'
                              : 'font-medium text-[#54202E]'
                          }`}
                        >
                          {detail.value}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
