import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calendar,
  Droplet,
  Home,
  Hourglass,
  Info,
  Languages,
  MapPin,
  Ruler,
  Scale,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import {
  biodataConfig,
  isPlaceholderValue,
  type PersonalField,
} from '../data/biodataConfig';
import { LiveAge } from './LiveAge';
import { SectionHeader } from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<PersonalField['icon'], typeof User> = {
  user: User,
  calendar: Calendar,
  hourglass: Hourglass,
  ruler: Ruler,
  scale: Scale,
  droplet: Droplet,
  languages: Languages,
  sparkles: Sparkles,
  users: Users,
  mapPin: MapPin,
  home: Home,
};

export function PersonalDetails() {
  const { personal } = biodataConfig;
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
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.04,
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
      id="personal"
      className="scroll-mt-20 bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={personal.eyebrow}
          title={personal.heading}
          subtitle={personal.subtitle}
        />

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-3.5 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          {personal.fields.map((field) => {
            const Icon = iconMap[field.icon];
            const isLiveAge = field.value === 'LIVE_AGE';
            const isPlaceholder = !isLiveAge && isPlaceholderValue(field.value);

            return (
              <div
                key={field.label}
                className="group flex items-start gap-3.5 rounded-2xl border border-[#C5A46D]/30 bg-[#FFF8EE] p-4 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A46D]/70 hover:shadow-md sm:p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4D5C4]/65 text-[#702C3B] transition-colors duration-300 group-hover:bg-[#702C3B] group-hover:text-[#FFF8EE]">
                  <Icon className="h-4.5 w-4.5" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium tracking-wide text-[#664951] uppercase">
                    {field.label}
                  </p>
                  <p
                    className={`mt-1 break-words text-sm font-semibold sm:text-base ${
                      isPlaceholder
                        ? 'font-normal italic text-[#664951]/80'
                        : 'text-[#54202E]'
                    }`}
                  >
                    {isLiveAge ? <LiveAge /> : field.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Relocation / Residence Note */}
        <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#C5A46D]/45 bg-[#F4D5C4]/35 p-4 sm:mt-8 sm:items-center sm:p-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#702C3B] text-[#FFF8EE]">
            <Info className="h-4 w-4" />
          </div>
          <p className="text-sm leading-relaxed text-[#54202E] sm:text-base">
            <span className="font-semibold">Future Residence Note: </span>
            {personal.additionalNote}
          </p>
        </div>
      </div>
    </section>
  );
}
