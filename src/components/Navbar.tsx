import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { biodata, getInitials } from '../data/biodata';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'My World', href: '#world' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Family', href: '#family' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const initials = getInitials(biodata.fullName);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const wasMenuOpen = isOpen;
    setIsOpen(false);

    const scrollToTarget = () => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (wasMenuOpen) {
      window.setTimeout(scrollToTarget, 180);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header
      className={`no-print sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C5A46D]/25 bg-[#FFF8EE]/95 shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-[#FFF8EE]/85 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#702C3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8EE]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A46D]/70 bg-[#702C3B] font-serif text-sm font-semibold tracking-wider text-[#FFF8EE] shadow-xs transition-transform duration-300 group-hover:scale-105">
            {initials}
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-base font-semibold tracking-tight text-[#702C3B] sm:text-lg">
              Biodata
            </span>
            <span className="text-[10px] tracking-[0.2em] text-[#C5A46D] uppercase">
              Personal Profile
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex lg:gap-1.5">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="relative rounded-full px-3 py-2 text-sm font-medium text-[#54202E] transition-colors duration-200 hover:bg-[#F4D5C4]/45 hover:text-[#702C3B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#702C3B]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A46D]/45 bg-[#FFFFFF]/80 text-[#702C3B] transition-colors hover:bg-[#F4D5C4]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#702C3B] md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#C5A46D]/25 bg-[#FFF8EE]/98 backdrop-blur-md md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex min-h-[46px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium text-[#54202E] transition-colors active:bg-[#F4D5C4]/55 hover:bg-[#F4D5C4]/40 hover:text-[#702C3B]"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#C5A46D]">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
