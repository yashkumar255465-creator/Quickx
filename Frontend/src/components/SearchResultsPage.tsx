import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, Search } from 'lucide-react';
import { CategoryPageId, ListingItem, PageId, SortOption } from '../types/marketplace';
import { CATEGORY_CONFIGS, HEADER_NAV_ITEMS } from '../data/categories';
import { ListingCard } from './ListingCard';
import { PromoSellCard } from './PromoSellCard';
import { NavLink } from './NavLink';

interface SearchResultsPageProps {
  searchQuery: string;
  listings: ListingItem[];
  onNavigate: (page: PageId) => void;
  onClearSearch: () => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectListing: (item: ListingItem) => void;
  onOpenSellPage: () => void;
}

export const SearchResultsPage: React.FC<SearchResultsPageProps> = ({
  searchQuery,
  listings,
  onNavigate,
  onClearSearch,
  wishlistIds,
  onToggleWishlist,
  onSelectListing,
  onOpenSellPage,
}) => {
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<'all' | CategoryPageId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('date_desc');

  const query = searchQuery.trim().toLowerCase();

  const matchingCategories = useMemo(() => {
    if (!query) return [];
    return HEADER_NAV_ITEMS.filter((nav) => {
      const cfg = CATEGORY_CONFIGS[nav.id];
      const hay = `${nav.label} ${cfg.navLabel} ${cfg.description}`.toLowerCase();
      return hay.includes(query);
    });
  }, [query]);

  const matchingAll = useMemo(() => {
    if (!query) return listings;
    return listings.filter((item) => {
      const catLabel = CATEGORY_CONFIGS[item.categoryPage].navLabel;
      const hay = `${item.title} ${item.brand || ''} ${item.subCategory} ${catLabel} ${item.specsLine || ''} ${item.location} ${item.description}`.toLowerCase();
      return hay.includes(query);
    });
  }, [listings, query]);

  const filtered = useMemo(() => {
    const base =
      selectedCategoryFilter === 'all'
        ? matchingAll
        : matchingAll.filter((item) => item.categoryPage === selectedCategoryFilter);

    return [...base].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      return b.timestamp - a.timestamp;
    });
  }, [matchingAll, selectedCategoryFilter, sortBy]);

  return (
    <main className="max-w-[1440px] mx-auto px-4 lg:px-6 pt-4 pb-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5C7A7D]">
        <button
          type="button"
          onClick={() => {
            onClearSearch();
            onNavigate('home');
          }}
          className="hover:text-[#002F34] hover:underline cursor-pointer"
        >
          Home
        </button>
        <ChevronRight className="w-3 h-3" />
        <span className="font-semibold text-[#002F34]">
          Search results {searchQuery.trim() ? `for "${searchQuery.trim()}"` : ''}
        </span>
      </nav>

      {/* Title & Sort Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#D8DFE0]">
        <div>
          <h1 className="font-display text-xl lg:text-2xl font-extrabold text-[#002F34]">
            {filtered.length} {filtered.length === 1 ? 'ad' : 'ads'} found
            {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ''}
          </h1>
          <p className="text-xs text-[#5C7A7D] mt-1">
            Searching across Cars, Mobiles, Furniture, Motorcycles, Cycles, Appliances, Electronics, EV Autos, Rent-Vehicle, Jobs, Fashion, Pets, and Books, Sports &amp; Hobbies
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold text-[#002F34]">SORT BY :</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-white border border-[#D8DFE0] rounded px-2.5 py-1.5 font-semibold text-[#002F34] cursor-pointer"
            >
              <option value="date_desc">Date Published</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
          <button
            type="button"
            onClick={() => {
              onClearSearch();
              onNavigate('home');
            }}
            className="px-3 py-1.5 text-xs font-bold text-[#002F34] border border-[#002F34] rounded hover:bg-[#002F34] hover:text-white transition-colors cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      </div>

      {/* Category Jump Shortcuts if search matches category names (e.g., "jobs", "fashion", "pets", "hobbies") */}
      {matchingCategories.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {matchingCategories.map((cat) => (
            <NavLink
              key={cat.id}
              page={cat.id}
              onNavigate={onNavigate}
              beforeNavigate={onClearSearch}
              className="px-4 py-2 bg-[#E6F7F6] hover:bg-[#C8F8F6] border border-[#00A49F]/40 rounded-[4px] flex items-center gap-2 text-xs font-bold text-[#002F34] transition-colors cursor-pointer"
            >
              <span>Open {CATEGORY_CONFIGS[cat.id].navLabel} Page</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#002F34]" />
            </NavLink>
          ))}
        </div>
      )}

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-4">
        <button
          type="button"
          onClick={() => setSelectedCategoryFilter('all')}
          className={`px-3.5 py-1.5 rounded-[4px] text-xs font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
            selectedCategoryFilter === 'all'
              ? 'bg-[#002F34] text-white border-[#002F34]'
              : 'bg-white text-[#002F34] border-[#D8DFE0] hover:border-[#002F34]'
          }`}
        >
          All Categories ({matchingAll.length})
        </button>
        {HEADER_NAV_ITEMS.map((nav) => {
          const count = matchingAll.filter((m) => m.categoryPage === nav.id).length;
          if (count === 0) return null;
          const active = selectedCategoryFilter === nav.id;
          return (
            <button
              key={nav.id}
              type="button"
              onClick={() => setSelectedCategoryFilter(nav.id)}
              className={`px-3.5 py-1.5 rounded-[4px] text-xs font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#002F34] text-white border-[#002F34]'
                  : 'bg-white text-[#002F34] border-[#D8DFE0] hover:border-[#002F34]'
              }`}
            >
              {nav.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#D8DFE0] rounded-[6px] p-12 text-center mt-2">
          <div className="w-12 h-12 rounded-full bg-[#F2F4F5] flex items-center justify-center mx-auto mb-3 text-[#5C7A7D]">
            <Search className="w-6 h-6" />
          </div>
          <h2 className="font-display text-lg font-bold text-[#002F34]">
            No ads matched &ldquo;{searchQuery.trim()}&rdquo;
          </h2>
          <p className="text-sm text-[#5C7A7D] mt-1 max-w-md mx-auto">
            Try searching for &ldquo;Jobs&rdquo;, &ldquo;Fashion&rdquo;, &ldquo;Guitar&rdquo;, &ldquo;Cricket&rdquo;, &ldquo;Swift&rdquo;, &ldquo;iPhone&rdquo;, or &ldquo;Sofa&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              onClearSearch();
              onNavigate('home');
            }}
            className="mt-5 px-5 py-2.5 bg-[#002F34] text-white text-xs font-bold rounded cursor-pointer"
          >
            Browse Home Listings
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-1">
          {filtered.map((item) => (
            <ListingCard
              key={item.id}
              item={item}
              isWishlisted={wishlistIds.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onSelect={onSelectListing}
            />
          ))}
          <PromoSellCard variant="home" onStartSelling={onOpenSellPage} />
        </div>
      )}
    </main>
  );
};
