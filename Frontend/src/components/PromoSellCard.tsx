import React from 'react';
import {
  Car,
  Smartphone,
  Armchair,
  Bike,
  CircleDot,
  Refrigerator,
  Tv,
  Building2,
  Megaphone,
  Shirt,
  BookOpen,
  Heart,
  Zap,
  Bus,
} from 'lucide-react';
import { CategoryPageId } from '../types/marketplace';

interface PromoSellCardProps {
  variant: 'home' | 'category';
  categoryId?: CategoryPageId;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  onStartSelling: () => void;
}

const PROMO_ICON_MAP: Record<CategoryPageId, React.ReactNode> = {
  cars: <Car className="w-6 h-6 text-[#00A49F]" />,
  phones: <Smartphone className="w-6 h-6 text-[#00A49F]" />,
  furniture: <Armchair className="w-6 h-6 text-[#00A49F]" />,
  motorcycles: <Bike className="w-6 h-6 text-[#00A49F]" />,
  bicycles: <CircleDot className="w-6 h-6 text-[#00A49F]" />,
  appliances: <Refrigerator className="w-6 h-6 text-[#00A49F]" />,
  electronics: <Tv className="w-6 h-6 text-[#00A49F]" />,
  rooms: <Building2 className="w-6 h-6 text-[#00A49F]" />,
  jobs: <Megaphone className="w-6 h-6 text-[#002F34]" />,
  fashion: <Shirt className="w-6 h-6 text-[#002F34]" />,
  hobbies: <BookOpen className="w-6 h-6 text-[#00A49F]" />,
  pets: <Heart className="w-6 h-6 fill-[#00A49F] text-[#00A49F]" />,
  'ev-autos': <Zap className="w-6 h-6 text-[#00A49F]" />,
  'rent-vehicle': <Bus className="w-6 h-6 text-[#00A49F]" />,
};

export const PromoSellCard: React.FC<PromoSellCardProps> = ({
  variant,
  categoryId = 'cars',
  title = 'Buyers are waiting...',
  subtitle = 'List your item today at no cost, your next buyer is just a click away',
  ctaLabel = 'SELL FOR FREE',
  onStartSelling,
}) => {
  if (variant === 'home') {
    return (
      <div className="bg-[#3A77FF] text-white rounded-[6px] p-5 flex flex-col justify-between min-h-[290px]">
        <div>
          <h3 className="font-display text-lg font-bold leading-snug">
            Want to see your stuff here?
          </h3>
          <p className="text-sm text-white/90 mt-2 leading-relaxed">
            Make some extra cash by selling things in your community. Go on, it&apos;s quick and easy.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartSelling}
          className="w-full py-2.5 px-4 bg-white text-[#002F34] hover:bg-[#F2F4F5] font-display font-bold text-sm rounded-[4px] transition-colors cursor-pointer"
        >
          Start selling
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FCFC] border-2 border-dashed border-[#6EE7DF] rounded-[6px] p-6 flex flex-col items-center justify-center text-center min-h-[290px]">
      <div className="w-12 h-12 rounded-full bg-[#E6F7F6] flex items-center justify-center mb-3">
        {PROMO_ICON_MAP[categoryId]}
      </div>
      <h3 className="font-display text-[17px] font-bold text-[#002F34]">{title}</h3>
      <p className="text-xs text-[#5C7A7D] mt-2 max-w-[220px] leading-relaxed">{subtitle}</p>
      <button
        type="button"
        onClick={onStartSelling}
        className="mt-5 w-full max-w-[200px] py-2.5 px-4 bg-[#002F34] hover:bg-[#00444B] text-white font-display font-bold text-xs tracking-wider rounded-[4px] transition-colors cursor-pointer"
      >
        {ctaLabel}
      </button>
    </div>
  );
};
