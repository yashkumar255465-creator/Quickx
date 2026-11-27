import React, { useState, useRef, useEffect } from 'react';
import {
  MapPin,
  ChevronDown,
  Search,
  Heart,
  MessageCircle,
  Plus,
  X,
  Check,
  Car,
  Bike,
  Smartphone,
  Armchair,
  CircleDot,
  Refrigerator,
  Tv,
  Building2,
  Home as HomeIcon,
  Briefcase,
  Shirt,
  BookOpen,
  Dog,
  Zap,
  Bus,
  ArrowRight,
} from 'lucide-react';
import { CategoryPageId, ListingItem, PageId } from '../types/marketplace';
import { AVAILABLE_LOCATIONS, CATEGORY_CONFIGS, HEADER_NAV_ITEMS } from '../data/categories';
import { formatINR } from '../utils/format';
import { NavLink } from './NavLink';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  selectedLocation: string;
  onLocationChange: (loc: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  allListings: ListingItem[];
  onSelectListing: (listing: ListingItem) => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  unreadChatCount: number;
  onOpenChats: () => void;
  onOpenSellPage: () => void;
}

const CATEGORY_ICONS: Record<CategoryPageId, React.ReactNode> = {
  cars: <Car className="w-4 h-4" />,
  motorcycles: <Bike className="w-4 h-4" />,
  phones: <Smartphone className="w-4 h-4" />,
  furniture: <Armchair className="w-4 h-4" />,
  bicycles: <CircleDot className="w-4 h-4" />,
  appliances: <Refrigerator className="w-4 h-4" />,
  electronics: <Tv className="w-4 h-4" />,
  hobbies: <BookOpen className="w-4 h-4" />,
  fashion: <Shirt className="w-4 h-4" />,
  jobs: <Briefcase className="w-4 h-4" />,
  pets: <Dog className="w-4 h-4" />,
  'ev-autos': <Zap className="w-4 h-4" />,
  'rent-vehicle': <Bus className="w-4 h-4" />,
  rooms: <Building2 className="w-4 h-4" />,
};

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  selectedLocation,
  onLocationChange,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  allListings,
  onSelectListing,
  wishlistCount,
  onOpenWishlist,
  unreadChatCount,
  onOpenChats,
  onOpenSellPage,
}) => {
  const [locationOpen, setLocationOpen] = useState(false);
  const [allCatsOpen, setAllCatsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [language, setLanguage] = useState('ENGLISH');
  const [searchFocused, setSearchFocused] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const locationRef = useRef<HTMLDivElement>(null);
  const allCatsRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (locationRef.current && !locationRef.current.contains(e.target as Node)) setLocationOpen(false);
      if (allCatsRef.current && !allCatsRef.current.contains(e.target as Node)) setAllCatsOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchFocused(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isCategoryPage =
    activePage !== 'home' && activePage !== 'search' && activePage !== 'post';

  const searchPlaceholder = isCategoryPage
    ? CATEGORY_CONFIGS[activePage].searchPlaceholder
    : 'Search "Cars, Mobiles, Rent-Vehicle, Jobs, Fashion, Pets..."';

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const matchingCategories =
    trimmedQuery.length > 0
      ? HEADER_NAV_ITEMS.filter((item) => {
          const cfg = CATEGORY_CONFIGS[item.id];
          const text = `${item.label} ${cfg.navLabel} ${cfg.description}`.toLowerCase();
          return text.includes(trimmedQuery);
        }).slice(0, 3)
      : [];

  const quickMatches =
    trimmedQuery.length > 0
      ? allListings
          .filter(
            (item) =>
              item.title.toLowerCase().includes(trimmedQuery) ||
              (item.brand && item.brand.toLowerCase().includes(trimmedQuery)) ||
              item.subCategory.toLowerCase().includes(trimmedQuery) ||
              CATEGORY_CONFIGS[item.categoryPage].navLabel.toLowerCase().includes(trimmedQuery) ||
              item.location.toLowerCase().includes(trimmedQuery) ||
              (item.specsLine && item.specsLine.toLowerCase().includes(trimmedQuery))
          )
          .slice(0, 6)
      : [];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    onSearchSubmit(searchQuery);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#D8DFE0] shadow-[0_1px_4px_rgba(0,47,52,0.06)]">
      {/* Main Header Row */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-6 h-[68px] flex items-center gap-3 lg:gap-4">
        {/* Brand Wordmark */}
        <NavLink
          page="home"
          onNavigate={onNavigate}
          beforeNavigate={() => onSearchChange('')}
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002F34] rounded px-1 py-1 cursor-pointer"
          aria-label="Quickx Home"
        >
          <span className="font-display font-extrabold text-[26px] tracking-tight leading-none text-[#002F34]">
            QUICK
          </span>
          <span className="font-display font-extrabold text-[26px] tracking-tight leading-none text-[#00A49F]">
            X
          </span>
        </NavLink>

        {/* Location Selector */}
        <div ref={locationRef} className="relative hidden md:block shrink-0">
          <button
            type="button"
            onClick={() => setLocationOpen((o) => !o)}
            className="h-[44px] w-[220px] lg:w-[240px] px-3 bg-white border-2 border-[#002F34] rounded flex items-center justify-between gap-2 text-sm text-[#002F34] hover:bg-[#F7F9FA] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2 min-w-0">
              <MapPin className="w-4 h-4 shrink-0 text-[#002F34]" />
              <span className="truncate font-medium">{selectedLocation}</span>
            </span>
            <ChevronDown
              className={`w-4 h-4 shrink-0 transition-transform duration-150 ${locationOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {locationOpen && (
            <div className="absolute left-0 top-[50px] w-[270px] bg-white border border-[#D8DFE0] rounded-md shadow-lg py-1.5 z-50">
              <div className="px-3 py-1.5 text-[11px] font-semibold text-[#5C7A7D] tracking-wider">
                POPULAR CITIES
              </div>
              {AVAILABLE_LOCATIONS.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    onLocationChange(loc);
                    setLocationOpen(false);
                  }}
                  className="w-full px-3 py-2 text-left text-sm flex items-center justify-between hover:bg-[#EBEEEF] text-[#002F34] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#5C7A7D]" />
                    <span>{loc}</span>
                  </span>
                  {selectedLocation === loc && <Check className="w-4 h-4 text-[#00A49F]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Working Search Bar */}
        <div ref={searchRef} className="relative flex-1 min-w-0">
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center h-[44px] border-2 border-[#002F34] rounded overflow-hidden bg-white focus-within:ring-2 focus-within:ring-[#23E5DB]/50"
          >
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchFocused(true);
              }}
              placeholder={searchPlaceholder}
              aria-label="Search marketplace listings"
              className="w-full h-full px-3.5 text-sm text-[#002F34] placeholder:text-[#5C7A7D] bg-transparent focus:outline-none"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  if (activePage === 'search') {
                    onNavigate('home');
                  }
                }}
                aria-label="Clear search"
                className="px-2 text-[#5C7A7D] hover:text-[#002F34] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              aria-label="Search"
              className="h-full px-4 bg-[#002F34] text-white flex items-center justify-center hover:bg-[#003E44] transition-colors shrink-0 cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>

          {/* Instant Autocomplete Suggestions (Categories + Listings) */}
          {searchFocused && trimmedQuery.length > 0 && (
            <div className="absolute left-0 right-0 top-[48px] bg-white border border-[#D8DFE0] rounded-md shadow-xl z-50 overflow-hidden">
              {matchingCategories.length > 0 && (
                <div className="p-2 bg-[#F7F9FA] border-b border-[#E5E7EB] space-y-1">
                  {matchingCategories.map((cat) => (
                    <NavLink
                      key={cat.id}
                      page={cat.id}
                      onNavigate={onNavigate}
                      beforeNavigate={() => {
                        setSearchFocused(false);
                        onSearchChange('');
                      }}
                      className="w-full px-3 py-2 rounded bg-white hover:bg-[#E6F7F6] border border-[#E5E7EB] flex items-center justify-between text-xs font-bold text-[#002F34] cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        {CATEGORY_ICONS[cat.id]}
                        <span>Explore {CATEGORY_CONFIGS[cat.id].navLabel} Page</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#00A49F]" />
                    </NavLink>
                  ))}
                </div>
              )}

              {quickMatches.length > 0 ? (
                <>
                  <div className="px-3.5 py-2 bg-[#F7F9FA] border-b border-[#E5E7EB] flex items-center justify-between text-xs text-[#5C7A7D]">
                    <span>Matching ads for &ldquo;{searchQuery.trim()}&rdquo;</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        onSearchSubmit(searchQuery);
                      }}
                      className="font-semibold text-[#002F34] hover:underline cursor-pointer"
                    >
                      View all results
                    </button>
                  </div>
                  <div className="divide-y divide-[#F2F4F5] max-h-[320px] overflow-y-auto">
                    {quickMatches.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          onSelectListing(item);
                        }}
                        className="w-full px-3.5 py-2.5 flex items-center gap-3 hover:bg-[#F7F9FA] text-left transition-colors cursor-pointer"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-11 h-9 object-cover rounded border border-[#E5E7EB] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#002F34] truncate">{item.title}</p>
                          <p className="text-xs text-[#5C7A7D] truncate">
                            {CATEGORY_CONFIGS[item.categoryPage].navLabel} · {item.area}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-[#002F34] tabular-nums shrink-0">
                          {item.salaryRangeText || formatINR(item.price, item.priceSuffix)}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                matchingCategories.length === 0 && (
                  <div className="p-4 text-sm text-[#5C7A7D] flex items-center justify-between">
                    <span>No instant title match. Press Enter to search full descriptions.</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        onSearchSubmit(searchQuery);
                      }}
                      className="px-3 py-1 bg-[#002F34] text-white text-xs font-semibold rounded cursor-pointer"
                    >
                      Search All
                    </button>
                  </div>
                )
              )}
            </div>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 lg:gap-3 shrink-0">
          {/* Language */}
          <div ref={langRef} className="relative hidden xl:block">
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-1 px-2 py-2 text-xs font-bold tracking-wide text-[#002F34] hover:text-[#00A49F] whitespace-nowrap cursor-pointer"
            >
              <span>{language}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-10 w-36 bg-white border border-[#D8DFE0] rounded shadow-lg py-1 z-50">
                {['ENGLISH', 'हिन्दी', 'ଓଡ଼ିଆ'].map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => {
                      setLanguage(l);
                      setLangOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-xs font-semibold text-[#002F34] hover:bg-[#EBEEEF] flex items-center justify-between cursor-pointer"
                  >
                    <span>{l}</span>
                    {language === l && <Check className="w-3.5 h-3.5 text-[#00A49F]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Wishlist */}
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label="Open Wishlist"
            className="relative p-2 rounded-full hover:bg-[#F2F4F5] text-[#002F34] transition-colors cursor-pointer"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#EF4444] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Chat */}
          <button
            type="button"
            onClick={onOpenChats}
            aria-label="Open Seller Chats"
            className="relative p-2 rounded-full hover:bg-[#F2F4F5] text-[#002F34] transition-colors cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" />
            {unreadChatCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#00A49F]" />
            )}
          </button>

          {/* User Avatar */}
          <div ref={profileRef} className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setProfileOpen((o) => !o)}
              className="flex items-center gap-1 p-1 rounded-full hover:bg-[#F2F4F5] cursor-pointer"
              aria-label="Account menu"
            >
              <span className="w-8 h-8 rounded-full bg-[#002F34] text-white text-xs font-bold flex items-center justify-center">
                BK
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#002F34]" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-11 w-52 bg-white border border-[#D8DFE0] rounded-md shadow-lg py-2 z-50">
                <div className="px-4 py-2 border-b border-[#E5E7EB]">
                  <p className="text-sm font-bold text-[#002F34]">Bikram K.</p>
                  <p className="text-xs text-[#5C7A7D]">{selectedLocation}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenWishlist();
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-[#002F34] hover:bg-[#F7F9FA] cursor-pointer"
                >
                  Saved Wishlist ({wishlistCount})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenChats();
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-[#002F34] hover:bg-[#F7F9FA] cursor-pointer"
                >
                  Messages &amp; Offers
                </button>
                <NavLink
                  page="post"
                  onNavigate={() => onOpenSellPage()}
                  beforeNavigate={() => setProfileOpen(false)}
                  className="block w-full px-4 py-2 text-left text-sm font-semibold text-[#00A49F] hover:bg-[#F7F9FA] cursor-pointer"
                >
                  Post a Free Ad
                </NavLink>
              </div>
            )}
          </div>

          {/* + SELL CTA Link */}
          <NavLink
            page="post"
            onNavigate={() => onOpenSellPage()}
            className="h-[40px] px-4 rounded-full bg-[#FFCE32] hover:bg-[#F5C324] text-[#002F34] font-display font-extrabold text-xs tracking-wide border-[3px] border-[#002F34] shadow-sm flex items-center gap-1 whitespace-nowrap shrink-0 transition-transform active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.75]" />
            <span>{activePage === 'jobs' ? 'POST JOB' : 'SELL'}</span>
          </NavLink>
        </div>
      </div>

      {/* Category Sub-Navigation Bar */}
      <div className="bg-white border-t border-[#EBEEEF]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6 h-[42px] flex items-center gap-4 lg:gap-5">
          {/* ALL CATEGORIES Dropdown */}
          <div ref={allCatsRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setAllCatsOpen((o) => !o)}
              className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#002F34] hover:text-[#00A49F] whitespace-nowrap cursor-pointer py-2"
            >
              <span>ALL CATEGORIES</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${allCatsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {allCatsOpen && (
              <div className="absolute left-0 top-[40px] w-[620px] max-w-[92vw] bg-white border border-[#D8DFE0] rounded-md shadow-xl p-4 z-50">
                <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#EBEEEF]">
                  <span className="text-xs font-bold text-[#5C7A7D] tracking-wider">
                    BROWSE ALL QUICKX PAGES
                  </span>
                  <NavLink
                    page="home"
                    onNavigate={onNavigate}
                    beforeNavigate={() => setAllCatsOpen(false)}
                    className="flex items-center gap-1.5 text-xs font-bold text-[#002F34] hover:text-[#00A49F] cursor-pointer"
                  >
                    <HomeIcon className="w-3.5 h-3.5" />
                    <span>Home Page</span>
                  </NavLink>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {HEADER_NAV_ITEMS.map((nav) => {
                    const cfg = CATEGORY_CONFIGS[nav.id];
                    const isActive = activePage === nav.id;
                    return (
                      <NavLink
                        key={nav.id}
                        page={nav.id}
                        onNavigate={onNavigate}
                        beforeNavigate={() => setAllCatsOpen(false)}
                        className={`p-2.5 rounded flex items-center gap-2.5 text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#E6F7F6] text-[#002F34] font-bold'
                            : 'hover:bg-[#F7F9FA] text-[#002F34]'
                        }`}
                      >
                        <span className="w-8 h-8 rounded bg-[#F2F4F5] flex items-center justify-center text-[#002F34] shrink-0">
                          {CATEGORY_ICONS[nav.id]}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">{cfg.navLabel}</p>
                          <p className="text-[11px] text-[#5C7A7D] truncate">
                            {cfg.subCategories[0]?.count?.toLocaleString('en-IN')} listings
                          </p>
                        </div>
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <span className="h-4 w-px bg-[#D8DFE0] shrink-0" aria-hidden="true" />

          {/* Single-Line Category Links */}
          <nav
            aria-label="Category navigation"
            className="flex items-center gap-4 lg:gap-5 overflow-x-auto no-scrollbar py-1"
          >
            <NavLink
              page="home"
              onNavigate={onNavigate}
              beforeNavigate={() => onSearchChange('')}
              className={`text-[13px] whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors cursor-pointer ${
                activePage === 'home'
                  ? 'border-[#002F34] font-bold text-[#002F34]'
                  : 'border-transparent text-[#33585C] hover:text-[#002F34]'
              }`}
            >
              Home
            </NavLink>
            {HEADER_NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <NavLink
                  key={item.id}
                  page={item.id}
                  onNavigate={onNavigate}
                  className={`text-[13px] whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#002F34] font-bold text-[#002F34]'
                      : 'border-transparent text-[#33585C] hover:text-[#002F34]'
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
