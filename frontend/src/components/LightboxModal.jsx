import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useSmoothScroll } from '../context/SmoothScrollContext';

export default function LightboxModal({ photos, activeIndex, onClose, onNavigate }) {
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  useEffect(() => {
    if (activeIndex === null) {
      resumeScroll();
      return undefined;
    }
    pauseScroll();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      resumeScroll();
    };
  }, [activeIndex, photos.length, onClose, onNavigate, pauseScroll, resumeScroll]);

  if (activeIndex === null || !photos[activeIndex]) return null;
  const current = photos[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative max-w-4xl w-full bg-navy-900 border border-navy-700 rounded-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 bg-navy-950/80 text-white hover:bg-teal-600 rounded-sm transition-colors"
          aria-label="Close gallery"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative bg-black flex items-center justify-center max-h-[75vh]">
          <img
            src={current.url || current.imageUrl}
            alt={current.caption || 'SEFTECH Project Photo'}
            className="max-h-[75vh] w-auto object-contain"
          />
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
                className="absolute left-3 p-2 bg-navy-950/75 text-white hover:bg-teal-600 rounded-sm transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                className="absolute right-3 p-2 bg-navy-950/75 text-white hover:bg-teal-600 rounded-sm transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="px-5 py-3 flex items-center justify-between gap-4 text-sm text-slate-200 border-t border-navy-800">
          <span>{current.caption || 'SEFTECH Project Site'}</span>
          <span className="text-xs text-slate-400 tabular-nums">
            {activeIndex + 1} / {photos.length}
          </span>
        </div>
      </div>
    </div>
  );
}
