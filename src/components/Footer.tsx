import { MapPin } from 'lucide-react';
import { biodata } from '../data/biodata';

export function Footer() {
  const { fullName, footer } = biodata;

  return (
    <footer className="border-t border-[#C5A46D]/25 bg-[#54202E] text-[#FFF8EE]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 border-b border-[#C5A46D]/20 pb-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-serif text-lg font-semibold tracking-wide text-[#FFF8EE]">
              {fullName}
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#F4D5C4] sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-[#C5A46D]" />
              <span>{footer.location}</span>
            </p>
          </div>

          <p className="max-w-md font-display text-base italic text-[#FFF8EE]/90 sm:text-right sm:text-lg">
            “{footer.message}”
          </p>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-2 text-xs text-[#F4D5C4]/80 sm:flex-row">
          <p>© {footer.copyrightYear} {fullName}. All rights reserved.</p>
          <p className="tracking-wider text-[#C5A46D] uppercase">
            Personal &amp; Family Introduction
          </p>
        </div>
      </div>
    </footer>
  );
}
