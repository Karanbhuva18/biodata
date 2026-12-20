import { Download } from 'lucide-react';
import { BackgroundMusic } from './BackgroundMusic';

export function SavePdfButton() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-50 flex items-center justify-center gap-2.5 px-3 sm:bottom-6">
      <button
        type="button"
        onClick={handlePrint}
        aria-label="Save marriage biodata as PDF"
        className="pointer-events-auto inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#C5A46D]/65 bg-[#54202E]/95 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#FFF8EE] uppercase shadow-[0_12px_30px_-8px_rgba(84,32,46,0.55)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#702C3B] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] sm:text-sm"
      >
        <Download className="h-4 w-4 text-[#C5A46D]" />
        <span>Save PDF</span>
      </button>

      <BackgroundMusic />
    </div>
  );
}
