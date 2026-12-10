import { useEffect, type ChangeEvent } from 'react';
import { ImagePlus, RotateCcw, X } from 'lucide-react';
import type { WishlistItem } from '../data/wishlistData';

interface PhotoCustomizerModalProps {
  isOpen: boolean;
  items: WishlistItem[];
  customImages: Record<number, string>;
  onUploadPhoto: (itemId: number, dataUrl: string) => void;
  onResetPhoto: (itemId: number) => void;
  onResetAll: () => void;
  onClose: () => void;
}

export function PhotoCustomizerModal({
  isOpen,
  items,
  customImages,
  onUploadPhoto,
  onResetPhoto,
  onResetAll,
  onClose,
}: PhotoCustomizerModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileSelect = (
    itemId: number,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPhoto(itemId, reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const hasAnyCustom = Object.keys(customImages).length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#4E3925]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-customizer-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[86vh] flex flex-col bg-[#FFFDF9] border border-[#D8B77A] rounded-2xl shadow-[0_24px_60px_rgba(38,25,14,0.28)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#4E3925]/12">
          <div>
            <h3
              id="photo-customizer-title"
              className="font-serif text-2xl font-semibold text-[#4E3925]"
            >
              Customize Item Photos
            </h3>
            <p className="text-sm text-[#765F49] mt-0.5">
              Swap any studio photo with your own local image files right in the preview.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo customizer"
            className="w-10 h-10 rounded-full border border-[#4E3925]/15 text-[#4E3925] hover:bg-[#783F43] hover:text-[#FFFDF9] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-4 divide-y divide-[#4E3925]/10">
          {items.map((item) => {
            const isCustomized = Boolean(customImages[item.id]);
            return (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#4E3925] truncate">
                    {String(item.id).padStart(2, '0')}. {item.name}
                  </p>
                  <p className="text-xs text-[#765F49] mt-0.5">
                    {isCustomized
                      ? 'Using your uploaded photo'
                      : item.suggestedPhotoName
                        ? `Ready for ${item.suggestedPhotoName} or default studio art`
                        : 'Using default studio artwork'}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FAF4EB] border border-[#4E3925]/15 text-xs font-semibold text-[#4E3925] hover:border-[#783F43] hover:text-[#783F43] transition-colors cursor-pointer whitespace-nowrap">
                    <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileSelect(item.id, e)}
                      className="sr-only"
                    />
                  </label>

                  {isCustomized && (
                    <button
                      type="button"
                      onClick={() => onResetPhoto(item.id)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#4E3925]/15 text-xs font-medium text-[#765F49] hover:text-[#783F43] hover:border-[#783F43] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-[#4E3925]/12 bg-[#FAF4EB]">
          {hasAnyCustom ? (
            <button
              type="button"
              onClick={onResetAll}
              className="text-xs font-semibold text-[#783F43] hover:underline cursor-pointer whitespace-nowrap"
            >
              Reset all to defaults
            </button>
          ) : (
            <span className="text-xs text-[#765F49]">
              Changes save locally in this browser
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#783F43] text-[#FFFDF9] text-xs font-semibold hover:bg-[#5E2F33] transition-colors cursor-pointer whitespace-nowrap"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
