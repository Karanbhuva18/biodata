import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { biodataConfig, isPlaceholderValue } from '../data/biodataConfig';

gsap.registerPlugin(ScrollTrigger);

function sanitizePhone(value: string): string {
  return value.replace(/[^\d+]/g, '');
}

export function Contact() {
  const { contact } = biodataConfig;
  const gridRef = useRef<HTMLDivElement>(null);

  const hasPhone = !isPlaceholderValue(contact.familyContactNumber);
  const hasWhatsapp = !isPlaceholderValue(contact.whatsappNumber);
  const hasEmail = !isPlaceholderValue(contact.email);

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
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, []);

  const contactItems = [
    {
      label: 'Family Contact Number',
      value: contact.familyContactNumber,
      isActive: hasPhone,
      buttonLabel: 'Call Now',
      href: hasPhone
        ? `tel:${sanitizePhone(contact.familyContactNumber)}`
        : undefined,
      icon: Phone,
      external: false,
    },
    {
      label: 'WhatsApp Number',
      value: contact.whatsappNumber,
      isActive: hasWhatsapp,
      buttonLabel: 'WhatsApp',
      href: hasWhatsapp
        ? `https://wa.me/${sanitizePhone(contact.whatsappNumber).replace(/^\+/, '')}`
        : undefined,
      icon: MessageCircle,
      external: true,
    },
    {
      label: 'Email',
      value: contact.email,
      isActive: hasEmail,
      buttonLabel: 'Email',
      href: hasEmail ? `mailto:${contact.email.trim()}` : undefined,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#54202E] py-16 text-[#FFF8EE] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold tracking-[0.22em] text-[#C5A46D] uppercase sm:text-base">
            {contact.eyebrow}
          </p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#FFF8EE] sm:text-4xl lg:text-5xl">
              {contact.heading}
            </h2>
            <span className="font-serif text-2xl italic text-[#F4D5C4] sm:text-3xl">
              {contact.editorialTitle}
            </span>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F4D5C4]/90 sm:text-base">
            {contact.subtitle}
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-3 lg:gap-6"
        >
          {contactItems.map((item) => {
            const Icon = item.icon;
            const isPlaceholder = !item.isActive;

            return (
              <div
                key={item.label}
                className="flex flex-col justify-between rounded-3xl border border-[#C5A46D]/35 bg-[#702C3B]/55 p-6 shadow-xs transition-all duration-300 hover:border-[#C5A46D]/70"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#C5A46D]/40 bg-[#FFF8EE]/10 text-[#F4D5C4]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#C5A46D]/70" />
                  </div>

                  <p className="mt-4 text-xs font-medium tracking-wider text-[#C5A46D] uppercase">
                    {item.label}
                  </p>

                  <p
                    className={`mt-1.5 break-all text-sm sm:text-base ${
                      isPlaceholder
                        ? 'italic text-[#F4D5C4]/80'
                        : 'font-semibold text-[#FFF8EE]'
                    }`}
                  >
                    {item.value}
                  </p>
                </div>

                <div className="mt-6">
                  {item.isActive && item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FFF8EE] px-5 py-2.5 text-sm font-medium text-[#54202E] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F4D5C4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.buttonLabel}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      title="Contact details will be enabled once added"
                      className="inline-flex min-h-[46px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-[#C5A46D]/35 bg-[#54202E]/60 px-5 py-2.5 text-sm font-medium text-[#F4D5C4]/65"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.buttonLabel}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Parents Direct Contact Bar */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6">
          <a
            href={`tel:${sanitizePhone(contact.fatherContactNumber)}`}
            className="flex items-center justify-between rounded-2xl border border-[#C5A46D]/35 bg-[#702C3B]/45 px-5 py-4 transition-all duration-300 hover:border-[#C5A46D]/75 hover:bg-[#702C3B]/70"
          >
            <div>
              <p className="text-[11px] font-medium tracking-wider text-[#C5A46D] uppercase">
                Father (Rohitbhai Bhuva)
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#FFF8EE] sm:text-base">
                {contact.fatherContactNumber}
              </p>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF8EE] text-[#54202E]">
              <Phone className="h-4 w-4" />
            </span>
          </a>

          <a
            href={`tel:${sanitizePhone(contact.motherContactNumber)}`}
            className="flex items-center justify-between rounded-2xl border border-[#C5A46D]/35 bg-[#702C3B]/45 px-5 py-4 transition-all duration-300 hover:border-[#C5A46D]/75 hover:bg-[#702C3B]/70"
          >
            <div>
              <p className="text-[11px] font-medium tracking-wider text-[#C5A46D] uppercase">
                Mother (Reenaben Bhuva)
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#FFF8EE] sm:text-base">
                {contact.motherContactNumber}
              </p>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF8EE] text-[#54202E]">
              <Phone className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
