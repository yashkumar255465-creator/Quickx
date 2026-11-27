import React, { useState } from 'react';
import { Heart, Phone, ShieldCheck } from 'lucide-react';
import { ListingItem } from '../types/marketplace';
import { formatINR } from '../utils/format';

interface ListingCardProps {
  item: ListingItem;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onSelect: (item: ListingItem) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  item,
  isWishlisted,
  onToggleWishlist,
  onSelect,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      onClick={() => onSelect(item)}
      className="group bg-white border border-[#D8DFE0] rounded-[6px] overflow-hidden flex flex-col cursor-pointer transition-all duration-150 hover:shadow-[0_6px_18px_rgba(0,47,52,0.09)] hover:-translate-y-0.5"
    >
      {/* 4:3 Image Container */}
      <div className="relative aspect-[4/3] w-full bg-[#EBEEEF] overflow-hidden">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#E6F7F6] to-[#D8DFE0] flex flex-col items-center justify-center p-4 text-center">
            <span className="text-xs font-bold text-[#002F34] uppercase tracking-wide">
              {item.categoryPage}
            </span>
            <span className="text-xs text-[#5C7A7D] mt-1 line-clamp-2">{item.title}</span>
          </div>
        )}

        {/* Top-Left Status Label */}
        {item.badgePrimary ? (
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            <span
              className={`px-2 py-0.5 text-[10px] font-extrabold tracking-wider rounded-[3px] shadow-sm inline-flex items-center gap-1 ${
                item.badgePrimary === 'FEATURED'
                  ? 'bg-[#FFCE32] text-[#002F34]'
                  : item.badgePrimary === 'CORPORATE'
                    ? 'bg-[#0D9488] text-white'
                    : item.badgePrimary === 'ECONOMY'
                      ? 'bg-[#2563EB] text-white'
                      : item.badgePrimary === 'COMMERCIAL'
                        ? 'bg-[#EA580C] text-white'
                        : item.badgePrimary === '100% ELECTRIC'
                          ? 'bg-[#16A34A] text-white'
                          : item.badgePrimary === 'CARGO LOADER'
                            ? 'bg-[#DC2626] text-white'
                            : 'bg-[#0D9488] text-white'
              }`}
            >
              {item.badgePrimary === 'VERIFIED' && <ShieldCheck className="w-3 h-3" />}
              <span>{item.badgePrimary}</span>
            </span>
            {item.badgeSecondary && (
              <span className="px-2 py-0.5 bg-[#002F34]/90 text-white text-[10px] font-bold tracking-wider rounded-[3px] shadow-sm">
                {item.badgeSecondary}
              </span>
            )}
          </div>
        ) : (
          <>
            {item.featured && (
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#FFCE32] text-[#002F34] text-[10px] font-extrabold tracking-wider rounded-[3px] shadow-sm">
                FEATURED
              </span>
            )}
            {!item.featured && item.verifiedUser && (
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#2563EB] text-white text-[10px] font-bold tracking-wide rounded-[3px] flex items-center gap-1 shadow-sm">
                <ShieldCheck className="w-3 h-3" />
                <span>Verified User</span>
              </span>
            )}
          </>
        )}

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(item.id);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-sm flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#002F34]'
            }`}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
        <div>
          {item.salaryRangeText ? (
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-display text-[18px] font-extrabold text-[#002F34] tabular-nums leading-tight">
                {item.salaryRangeText}
              </p>
              {item.salaryPeriod && (
                <span className="text-[11px] font-medium text-[#5C7A7D] shrink-0">
                  | {item.salaryPeriod}
                </span>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-[19px] font-extrabold text-[#002F34] tabular-nums leading-tight">
                {formatINR(item.price, item.priceSuffix)}
              </p>
              {item.rentalTag && (
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-[3px] shrink-0 ${
                    item.rentalTag === 'Wedding / VIP'
                      ? 'bg-[#F3E8FF] text-[#6B21A8]'
                      : item.rentalTag.includes('Seater') || item.rentalTag.includes('mo') || item.rentalTag === 'Goods Carrier'
                        ? 'bg-[#F1F5F9] text-[#334155]'
                        : 'bg-[#E6F7F6] text-[#0D7C77]'
                  }`}
                >
                  {item.rentalTag}
                </span>
              )}
            </div>
          )}
          <h3 className="text-[14px] font-bold text-[#002F34] mt-1.5 line-clamp-1 leading-snug">
            {item.title}
          </h3>
          {item.specsLine && (
            <p className="text-[11px] text-[#5C7A7D] mt-1 truncate">{item.specsLine}</p>
          )}
        </div>

        <div className="pt-2 border-t border-[#F2F4F5] flex items-center justify-between gap-2 text-[10px] font-medium text-[#5C7A7D] tracking-wide uppercase">
          <span className="truncate">{item.location}</span>
          <span className="shrink-0 tabular-nums flex items-center gap-1.5">
            {item.showCallIcon && (
              <span className="w-5 h-5 rounded-full bg-[#002F34] text-white inline-flex items-center justify-center">
                <Phone className="w-2.5 h-2.5" />
              </span>
            )}
            <span>{item.dateLabel}</span>
          </span>
        </div>
      </div>
    </article>
  );
};
