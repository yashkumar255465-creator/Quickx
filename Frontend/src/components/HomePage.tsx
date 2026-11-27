import React, { useState } from 'react';
import {
  Tv,
  Car,
  Armchair,
  Building2,
  Smartphone,
  Bike,
  CircleDot,
  Refrigerator,
  BookOpen,
  Shirt,
  Briefcase,
  Dog,
  Zap,
  Bus,
} from 'lucide-react';
import { CategoryPageId, ListingItem, PageId } from '../types/marketplace';
import { ListingCard } from './ListingCard';
import { PromoSellCard } from './PromoSellCard';
import { NavLink } from './NavLink';

interface HomePageProps {
  listings: ListingItem[];
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectListing: (item: ListingItem) => void;
  onNavigate: (page: PageId) => void;
  onOpenSellPage: () => void;
}

const QUICK_CATEGORY_ICONS: {
  pageId: CategoryPageId;
  label: string;
  iconBg: string;
  iconColor: string;
  icon: React.ReactNode;
}[] = [
  {
    pageId: 'electronics',
    label: 'Electronics & TV',
    iconBg: 'bg-[#EFF6FF]',
    iconColor: 'text-[#2563EB]',
    icon: <Tv className="w-5 h-5" />,
  },
  {
    pageId: 'cars',
    label: 'Vehicles & Cars',
    iconBg: 'bg-[#FEF2F2]',
    iconColor: 'text-[#DC2626]',
    icon: <Car className="w-5 h-5" />,
  },
  {
    pageId: 'furniture',
    label: 'Furniture',
    iconBg: 'bg-[#FFFBEB]',
    iconColor: 'text-[#D97706]',
    icon: <Armchair className="w-5 h-5" />,
  },
  {
    pageId: 'rooms',
    label: 'Rooms & Plots',
    iconBg: 'bg-[#ECFDF5]',
    iconColor: 'text-[#059669]',
    icon: <Building2 className="w-5 h-5" />,
  },
  {
    pageId: 'phones',
    label: 'Mobiles',
    iconBg: 'bg-[#F5F3FF]',
    iconColor: 'text-[#7C3AED]',
    icon: <Smartphone className="w-5 h-5" />,
  },
  {
    pageId: 'motorcycles',
    label: 'Motorcycles',
    iconBg: 'bg-[#ECFEFF]',
    iconColor: 'text-[#0891B2]',
    icon: <Bike className="w-5 h-5" />,
  },
  {
    pageId: 'bicycles',
    label: 'Bicycles',
    iconBg: 'bg-[#FEF9C3]',
    iconColor: 'text-[#CA8A04]',
    icon: <CircleDot className="w-5 h-5" />,
  },
  {
    pageId: 'appliances',
    label: 'Appliances',
    iconBg: 'bg-[#F1F5F9]',
    iconColor: 'text-[#475569]',
    icon: <Refrigerator className="w-5 h-5" />,
  },
  {
    pageId: 'hobbies',
    label: 'Hobbies & Sports',
    iconBg: 'bg-[#ECFDF5]',
    iconColor: 'text-[#0D9488]',
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    pageId: 'fashion',
    label: 'Fashion',
    iconBg: 'bg-[#FDF2F8]',
    iconColor: 'text-[#DB2777]',
    icon: <Shirt className="w-5 h-5" />,
  },
  {
    pageId: 'jobs',
    label: 'Jobs',
    iconBg: 'bg-[#EEF2FF]',
    iconColor: 'text-[#4F46E5]',
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    pageId: 'pets',
    label: 'Pets',
    iconBg: 'bg-[#F0FDF4]',
    iconColor: 'text-[#16A34A]',
    icon: <Dog className="w-5 h-5" />,
  },
  {
    pageId: 'ev-autos',
    label: 'EV Autos',
    iconBg: 'bg-[#ECFEFF]',
    iconColor: 'text-[#0D9488]',
    icon: <Zap className="w-5 h-5" />,
  },
  {
    pageId: 'rent-vehicle',
    label: 'Rent-Vehicle',
    iconBg: 'bg-[#FFF7ED]',
    iconColor: 'text-[#EA580C]',
    icon: <Bus className="w-5 h-5" />,
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  listings,
  wishlistIds,
  onToggleWishlist,
  onSelectListing,
  onNavigate,
  onOpenSellPage,
}) => {
  const [extraVisibleCount, setExtraVisibleCount] = useState(0);

  const electronicItems = listings.filter((l) => l.homeSection === 'electronics').slice(0, 4);
  const vehicleItems = listings.filter((l) => l.homeSection === 'vehicles').slice(0, 4);
  const furnitureItems = listings.filter((l) => l.homeSection === 'furniture').slice(0, 4);
  const roomItems = listings.filter((l) => l.homeSection === 'rooms').slice(0, 3);

  const shownIds = new Set([
    ...electronicItems.map((i) => i.id),
    ...vehicleItems.map((i) => i.id),
    ...furnitureItems.map((i) => i.id),
    ...roomItems.map((i) => i.id),
  ]);

  const remainingFreshItems = listings.filter((l) => !shownIds.has(l.id));
  const extraItems = remainingFreshItems.slice(0, extraVisibleCount);

  return (
    <main className="max-w-[1440px] mx-auto px-4 lg:px-6 pb-12">
      {/* Top Category Quick-Launch Strip */}
      <section aria-label="Browse categories" className="pt-5 pb-6">
        <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {QUICK_CATEGORY_ICONS.map((cat) => (
            <NavLink
              key={cat.pageId}
              page={cat.pageId}
              onNavigate={onNavigate}
              className="min-w-[104px] flex-1 group bg-white border border-[#E5E7EB] hover:border-[#002F34] rounded-lg p-2.5 flex flex-col items-center justify-center gap-1.5 transition-all hover:shadow-sm cursor-pointer"
            >
              <span
                className={`w-10 h-10 rounded-full ${cat.iconBg} ${cat.iconColor} flex items-center justify-center transition-transform group-hover:scale-105`}
              >
                {cat.icon}
              </span>
              <span className="text-[11px] font-semibold text-[#002F34] text-center leading-tight whitespace-nowrap">
                {cat.label}
              </span>
            </NavLink>
          ))}
        </div>
      </section>

      {/* Section 1: Electronic Items */}
      <section className="mb-9">
        <div className="flex items-end justify-between mb-3.5">
          <div>
            <h2 className="font-display text-[20px] font-bold text-[#002F34] leading-tight">
              Electronic Items
            </h2>
            <p className="text-xs text-[#5C7A7D] mt-0.5">
              Smartphones, Laptops, Audio, TV &amp; Home Appliances
            </p>
          </div>
          <NavLink
            page="electronics"
            onNavigate={onNavigate}
            className="text-xs font-bold text-[#002F34] underline underline-offset-4 hover:text-[#00A49F] whitespace-nowrap cursor-pointer"
          >
            View All
          </NavLink>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {electronicItems.map((item) => (
            <ListingCard
              key={item.id}
              item={item}
              isWishlisted={wishlistIds.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onSelect={onSelectListing}
            />
          ))}
        </div>
      </section>

      {/* Section 2: Vehicles */}
      <section className="mb-9">
        <div className="flex items-end justify-between mb-3.5">
          <div>
            <h2 className="font-display text-[20px] font-bold text-[#002F34] leading-tight">
              Vehicles
            </h2>
            <p className="text-xs text-[#5C7A7D] mt-0.5">
              Cars, Motorcycles, Commercial Vehicles &amp; Spares
            </p>
          </div>
          <NavLink
            page="cars"
            onNavigate={onNavigate}
            className="text-xs font-bold text-[#002F34] underline underline-offset-4 hover:text-[#00A49F] whitespace-nowrap cursor-pointer"
          >
            View All
          </NavLink>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {vehicleItems.map((item) => (
            <ListingCard
              key={item.id}
              item={item}
              isWishlisted={wishlistIds.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onSelect={onSelectListing}
            />
          ))}
        </div>
      </section>

      {/* Section 3: Furniture & Home Decor */}
      <section className="mb-9">
        <div className="flex items-end justify-between mb-3.5">
          <div>
            <h2 className="font-display text-[20px] font-bold text-[#002F34] leading-tight">
              Furniture &amp; Home Decor
            </h2>
            <p className="text-xs text-[#5C7A7D] mt-0.5">
              Beds, Sofas, Wardrobes, Dining Sets &amp; Study Tables
            </p>
          </div>
          <NavLink
            page="furniture"
            onNavigate={onNavigate}
            className="text-xs font-bold text-[#002F34] underline underline-offset-4 hover:text-[#00A49F] whitespace-nowrap cursor-pointer"
          >
            View All
          </NavLink>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {furnitureItems.map((item) => (
            <ListingCard
              key={item.id}
              item={item}
              isWishlisted={wishlistIds.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onSelect={onSelectListing}
            />
          ))}
        </div>
      </section>

      {/* Section 4: Rooms, Plots & Apartments */}
      <section className="mb-9">
        <div className="flex items-end justify-between mb-3.5">
          <div>
            <h2 className="font-display text-[20px] font-bold text-[#002F34] leading-tight">
              Rooms, Plots &amp; Apartments
            </h2>
            <p className="text-xs text-[#5C7A7D] mt-0.5">
              Hostels/PG, Rented Flats, Lands, Commercial &amp; Plots for Sale
            </p>
          </div>
          <NavLink
            page="rooms"
            onNavigate={onNavigate}
            className="text-xs font-bold text-[#002F34] underline underline-offset-4 hover:text-[#00A49F] whitespace-nowrap cursor-pointer"
          >
            View All
          </NavLink>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roomItems.slice(0, 2).map((item) => (
            <ListingCard
              key={item.id}
              item={item}
              isWishlisted={wishlistIds.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onSelect={onSelectListing}
            />
          ))}
          <PromoSellCard variant="home" onStartSelling={onOpenSellPage} />
          {roomItems[2] && (
            <ListingCard
              key={roomItems[2].id}
              item={roomItems[2]}
              isWishlisted={wishlistIds.includes(roomItems[2].id)}
              onToggleWishlist={onToggleWishlist}
              onSelect={onSelectListing}
            />
          )}
        </div>
      </section>

      {/* Extra Loaded Recommendations */}
      {extraItems.length > 0 && (
        <section className="mb-8">
          <div className="flex items-end justify-between mb-3.5">
            <div>
              <h2 className="font-display text-[20px] font-bold text-[#002F34] leading-tight">
                Fresh Recommendations Across Quickx
              </h2>
              <p className="text-xs text-[#5C7A7D] mt-0.5">
                Fashion, Books, Sports &amp; Hobbies, Jobs, Appliances &amp; Smartphones near you
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {extraItems.map((item) => (
              <ListingCard
                key={item.id}
                item={item}
                isWishlisted={wishlistIds.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onSelect={onSelectListing}
              />
            ))}
          </div>
        </section>
      )}

      {/* Load More Button */}
      {extraVisibleCount < remainingFreshItems.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setExtraVisibleCount((c) => c + 8)}
            className="px-6 py-2.5 bg-white border-2 border-[#002F34] hover:bg-[#002F34] hover:text-white text-[#002F34] font-display font-bold text-sm rounded-[4px] transition-colors cursor-pointer"
          >
            Load more
          </button>
        </div>
      )}
    </main>
  );
};
