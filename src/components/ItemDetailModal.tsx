import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, X } from 'lucide-react';
import { AVAILABILITY_CONFIG, type WishlistItem } from '../data/wishlistData';
import { CustomProductArtwork } from './CustomProductArtwork';

interface ItemDetailModalProps {
  item: WishlistItem | null;
  customImage?: string;
  onClose: () => void;
}

export function ItemDetailModal({
  item,
  customImage,
  onClose,
}: ItemDetailModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [item?.id, customImage]);

  useEffect(() => {
    if (!item) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const meta = AVAILABILITY_CONFIG[item.availabilityStatus];
  const activeImageSrc = customImage || item.image;
  const shouldRenderPhoto = Boolean(activeImageSrc) && !imgFailed;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#4E3925]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FFFDF9] border border-[#D8B77A] rounded-2xl shadow-[0_24px_60px_rgba(38,25,14,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close item details"
          className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-[#FFFDF9]/95 border border-[#4E3925]/15 text-[#4E3925] hover:bg-[#783F43] hover:text-[#FFFDF9] transition-colors duration-200 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#783F43]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Product Image Preview */}
        <div
          className={`aspect-[16/10] w-full border-b border-[#4E3925]/10 overflow-hidden ${
            item.imageFit === 'contain' ? 'bg-white p-4' : 'bg-[#F3EDE2]'
          }`}
        >
          {shouldRenderPhoto ? (
            <img
              src={activeImageSrc}
              alt={item.name}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`w-full h-full ${
                item.imageFit === 'contain' ? 'object-contain' : 'object-cover'
              } ${item.largeImage ? 'scale-110' : ''}`}
            />
          ) : (
            <CustomProductArtwork
              variant={item.customArt ?? 'fallback'}
              title={item.name}
            />
          )}
        </div>

        {/* Details Body */}
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#78866B] mb-2">
            <span className="inline-flex items-center gap-1 text-[#845E26] font-semibold tracking-[0.1em] uppercase">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {meta.label}
            </span>
          </div>

          <h3
            id="item-modal-title"
            className="font-serif text-2xl sm:text-[1.75rem] font-semibold leading-tight text-[#4E3925] mb-5"
          >
            {item.name}
          </h3>

          {/* Store & Shopping Notes */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#FAF4EB] border border-[#4E3925]/10 mb-6">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#783F43] mb-1.5">
              Where to Find It
            </p>
            <p className="text-sm text-[#4E3925] leading-relaxed">
              {item.additionalNotes || meta.description}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3">
            {item.productUrl.trim() && (
              <a
                href={item.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#783F43] text-[#FFFDF9] text-sm font-semibold hover:bg-[#5E2F33] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>Open Link</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-[#783F43] text-[#783F43] text-sm font-semibold hover:bg-[#783F43] hover:text-[#FFFDF9] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
