import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { biodataConfig } from '../data/biodataConfig';
import { images } from '../data/images';
import { SectionHeader } from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function PhotoGallery() {
  const { gallery: galleryCopy } = biodataConfig;
  const { gallery } = images;
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 26, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: idx * 0.09,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          }
        );

        // Subtle alternating scroll parallax depth
        gsap.to(card, {
          y: idx % 2 === 1 ? -18 : -8,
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
      id="gallery"
      className="scroll-mt-20 overflow-hidden bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={galleryCopy.eyebrow}
          title={galleryCopy.heading}
          subtitle={galleryCopy.subtitle}
        />

        {/* Balanced 4-Photo Editorial Grid (1 col mobile, 2x2 tablet, 4 cols desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {gallery.map((photo, index) => (
            <figure
              key={photo.title}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="group overflow-hidden rounded-3xl border border-[#C5A46D]/35 bg-[#FFF8EE] p-3 shadow-xs transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#EDE2D4]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{ objectPosition: photo.objectPosition }}
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                    photo.imageScaleClass ?? ''
                  }`}
                />
              </div>

              <figcaption className="px-2 pt-4 pb-2">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
                  0{index + 1} — {photo.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#54202E]">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
