import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  Gift,
  Globe,
  MapPin,
  ShoppingBag,
} from 'lucide-react';
import {
  AVAILABILITY_CONFIG,
  type AvailabilityStatus,
  type WishlistItem,
} from '../data/wishlistData';
import { CustomProductArtwork } from './CustomProductArtwork';

interface WishlistCardProps {
  item: WishlistItem;
  customImage?: string;
  onOpenStoreModal: (item: WishlistItem) => void;
}

function StatusIcon({ status }: { status: AvailabilityStatus }) {
  if (status === 'available-online') {
    return <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
  if (status === 'specific-store') {
    return <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
  return <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
}

export function WishlistCard({
  item,
  customImage,
  onOpenStoreModal,
}: WishlistCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const meta = AVAILABILITY_CONFIG[item.availabilityStatus];
  const hasExternalLink =
    Boolean(item.productUrl.trim()) &&
    item.availabilityStatus !== 'in-store-only';

  const activeImageSrc = customImage || item.image;
  const shouldRenderPhoto = Boolean(activeImageSrc) && !imgFailed;

  const statusTone =
    item.availabilityStatus === 'available-online'
      ? 'text-[#515E46]'
      : item.availabilityStatus === 'specific-store'
        ? 'text-[#783F43]'
        : 'text-[#845E26]';

  const indexLabel = String(item.id).padStart(2, '0');

  const cardInner = (
    <>
      {/* Studio Product Media Frame */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden border-b border-[#4E3925]/10 ${
          item.imageFit === 'contain'
            ? item.imageBg
              ? 'bg-[#E6E6E6]'
              : 'bg-white p-3'
            : 'bg-[#F3EDE2]'
        }`}
      >
        {shouldRenderPhoto ? (
          <img
            src={activeImageSrc}
            alt={item.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              item.imageFit === 'contain' ? 'object-contain' : 'object-cover'
            } ${
              item.largeImage
                ? 'scale-[1.16] group-hover:scale-[1.22]'
                : 'scale-100 group-hover:scale-[1.045]'
            }`}
          />
        ) : (
          <div
            className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              item.largeImage
                ? 'scale-[1.1] group-hover:scale-[1.16]'
                : 'group-hover:scale-[1.04]'
            }`}
          >
            <CustomProductArtwork
              variant={item.customArt ?? 'fallback'}
              title={item.name}
            />
          </div>
        )}

        {/* Subtle Gift Tag Corner Ornament */}
        <div
          aria-hidden="true"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FFFDF9]/90 border border-[#D8B77A]/60 flex items-center justify-center text-[#783F43] shadow-xs"
        >
          <Gift className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Editorial Card Body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {/* Clean Unboxed Metadata Line */}
        <div className="flex items-center gap-2 text-xs text-[#78866B] font-medium mb-2">
          <span className="tabular-nums font-serif italic text-sm text-[#765F49]">
            No. {indexLabel}
          </span>
        </div>

        {/* Product Name */}
        <h3 className="font-serif text-[1.4rem] font-semibold leading-snug text-[#4E3925] mb-5 whitespace-pre-line">
          {item.name}
        </h3>

        {/* Availability Indicator & Interactive Footer */}
        <div className="mt-auto pt-4 border-t border-dashed border-[#4E3925]/15 space-y-1.5">
          <div className="flex items-center justify-between gap-3">
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase ${statusTone}`}
            >
              <StatusIcon status={item.availabilityStatus} />
              <span>{meta.label}</span>
            </span>

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#783F43] whitespace-nowrap shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
              <span>{meta.actionLabel}</span>
              {hasExternalLink ? (
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </span>
          </div>

          <p className="text-xs text-[#765F49]/90">{meta.description}</p>
        </div>
      </div>
    </>
  );

  const sharedClasses =
    'group flex flex-col w-full text-left bg-[#FFFDF9] border border-[#4E3925]/12 rounded-2xl overflow-hidden shadow-[0_6px_22px_rgba(78,57,37,0.06)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(78,57,37,0.12)] hover:border-[#D8B77A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#783F43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EBDD] cursor-pointer';

  if (hasExternalLink) {
    return (
      <a
        href={item.productUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClasses}
        aria-label={`${item.name} — opens product page in a new tab`}
      >
        {cardInner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpenStoreModal(item)}
      className={sharedClasses}
      aria-label={`${item.name} — open store notes popup`}
    >
      {cardInner}
    </button>
  );
}
