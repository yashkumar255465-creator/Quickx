import React, { useState, useMemo, useEffect } from 'react';
import { Bus, Car, ChevronUp, ChevronRight, Search, SlidersHorizontal, X, Zap } from 'lucide-react';
import {
  CategoryPageId,
  FilterState,
  ListingItem,
  PageId,
  SortOption,
} from '../types/marketplace';
import {
  BHUBANESHWAR_AREAS,
  CATEGORY_CONFIGS,
  KANPUR_AREAS,
  RENT_VEHICLE_AREAS,
} from '../data/categories';
import { extractCityName } from '../utils/format';
import { ListingCard } from './ListingCard';
import { PromoSellCard } from './PromoSellCard';
import { NavLink } from './NavLink';

interface CategoryPageProps {
  categoryId: CategoryPageId;
  listings: ListingItem[];
  selectedLocation: string;
  searchQuery: string;
  onNavigate: (page: PageId) => void;
  onClearSearch: () => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectListing: (item: ListingItem) => void;
  onOpenSellPage: () => void;
}

const createInitialFilterState = (minBudget: number, maxBudget: number): FilterState => ({
  subCategory: 'all',
  area: 'all',
  minBudget: String(minBudget),
  maxBudget: String(maxBudget),
  brands: [],
  minYear: '',
  maxYear: '',
  selectedGroups: {},
});

export const CategoryPage: React.FC<CategoryPageProps> = ({
  categoryId,
  listings,
  selectedLocation,
  searchQuery,
  onNavigate,
  onClearSearch,
  wishlistIds,
  onToggleWishlist,
  onSelectListing,
  onOpenSellPage,
}) => {
  const config = CATEGORY_CONFIGS[categoryId];
  const cityName = extractCityName(selectedLocation);
  const areaList = selectedLocation.toLowerCase().includes('kanpur')
    ? KANPUR_AREAS
    : categoryId === 'rent-vehicle'
      ? RENT_VEHICLE_AREAS
      : BHUBANESHWAR_AREAS;

  const [filters, setFilters] = useState<FilterState>(() =>
    createInitialFilterState(config.budgetMinDefault, config.budgetMaxDefault)
  );
  const [appliedMinBudget, setAppliedMinBudget] = useState<number>(0);
  const [appliedMaxBudget, setAppliedMaxBudget] = useState<number>(Number.MAX_SAFE_INTEGER);
  const [brandSearch, setBrandSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('date_desc');
  const [visibleLimit, setVisibleLimit] = useState(categoryId === 'rent-vehicle' ? 12 : 11);
  const [descExpanded, setDescExpanded] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setFilters(createInitialFilterState(config.budgetMinDefault, config.budgetMaxDefault));
    setAppliedMinBudget(0);
    setAppliedMaxBudget(Number.MAX_SAFE_INTEGER);
    setBrandSearch('');
    setSortBy('date_desc');
    setVisibleLimit(categoryId === 'rent-vehicle' ? 12 : 11);
    setDescExpanded(false);
    setCollapsedSections({});
  }, [categoryId, config.budgetMinDefault, config.budgetMaxDefault]);

  const toggleSection = (key: string) => {
    setCollapsedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleBrand = (brandVal: string) => {
    setFilters((prev) => {
      const exists = prev.brands.includes(brandVal);
      return {
        ...prev,
        brands: exists ? prev.brands.filter((b) => b !== brandVal) : [...prev.brands, brandVal],
      };
    });
  };

  const toggleGroupOption = (groupId: string, val: string, singleSelect = false) => {
    setFilters((prev) => {
      const current = prev.selectedGroups[groupId] || [];
      let next: string[];
      if (singleSelect) {
        next = current.includes(val) ? [] : [val];
      } else {
        next = current.includes(val) ? current.filter((v) => v !== val) : [...current, val];
      }
      return {
        ...prev,
        selectedGroups: {
          ...prev.selectedGroups,
          [groupId]: next,
        },
      };
    });
  };

  const handleApplyBudget = () => {
    const min = Number(filters.minBudget) || 0;
    const max = Number(filters.maxBudget) || Number.MAX_SAFE_INTEGER;
    setAppliedMinBudget(min);
    setAppliedMaxBudget(max);
  };

  const resetAllFilters = () => {
    setFilters(createInitialFilterState(config.budgetMinDefault, config.budgetMaxDefault));
    setAppliedMinBudget(0);
    setAppliedMaxBudget(Number.MAX_SAFE_INTEGER);
    setBrandSearch('');
    if (searchQuery.trim()) onClearSearch();
  };

  const categoryListings = useMemo(
    () => listings.filter((item) => item.categoryPage === categoryId),
    [listings, categoryId]
  );

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = categoryListings.filter((item) => {
      if (filters.subCategory !== 'all' && item.subCategory !== filters.subCategory) {
        return false;
      }
      if (filters.area !== 'all' && item.area !== filters.area) {
        return false;
      }
      if (item.price < appliedMinBudget || item.price > appliedMaxBudget) {
        return false;
      }
      if (filters.brands.length > 0 && (!item.brand || !filters.brands.includes(item.brand))) {
        return false;
      }
      if (filters.minYear && item.year && item.year < Number(filters.minYear)) {
        return false;
      }
      if (filters.maxYear && item.year && item.year > Number(filters.maxYear)) {
        return false;
      }
      if (q.length > 0) {
        const hay = `${item.title} ${item.brand || ''} ${item.subCategory} ${item.specsLine || ''} ${item.location} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      for (const [groupId, selectedVals] of Object.entries(filters.selectedGroups)) {
        if (selectedVals.length === 0) continue;
        const itemVal = item[groupId as keyof ListingItem];
        if (!itemVal || !selectedVals.includes(String(itemVal))) {
          return false;
        }
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      return b.timestamp - a.timestamp;
    });
  }, [
    categoryListings,
    filters,
    appliedMinBudget,
    appliedMaxBudget,
    searchQuery,
    sortBy,
  ]);

  const hasActiveFilters =
    filters.subCategory !== 'all' ||
    filters.area !== 'all' ||
    filters.brands.length > 0 ||
    filters.minYear !== '' ||
    filters.maxYear !== '' ||
    appliedMinBudget > 0 ||
    appliedMaxBudget < Number.MAX_SAFE_INTEGER ||
    Object.values(filters.selectedGroups).some((arr) => arr.length > 0) ||
    searchQuery.trim().length > 0;

  const visibleListings = filteredListings.slice(0, visibleLimit);
  const firstBatch = visibleListings.slice(0, 7);
  const secondBatch = visibleListings.slice(7);

  const visibleBrands = config.brands.filter((b) =>
    b.label.toLowerCase().includes(brandSearch.trim().toLowerCase())
  );

  const formattedH1 = config.h1Title.replace(/\{city\}/gi, cityName);
  const formattedDesc = config.description.replace(/\{city\}/gi, cityName);
  const formattedCountHeader = hasActiveFilters
    ? `${filteredListings.length} matching ads near ${cityName}`
    : config.adsCountLabel.replace(/\{city\}/gi, (m) =>
        m === '{CITY}' ? cityName.toUpperCase() : cityName
      );

  const showYearFilter = ['cars', 'phones', 'motorcycles', 'bicycles', 'appliances', 'ev-autos'].includes(
    categoryId
  );

  const SidebarContent = (
    <div className="bg-white border border-[#D8DFE0] rounded-[6px] divide-y divide-[#EBEEEF]">
      {/* Filter Header */}
      <div className="px-4 py-3 flex items-center justify-between">
        <span className="text-xs font-extrabold tracking-wider text-[#002F34]">FILTERS</span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-xs font-bold text-[#3A77FF] hover:underline cursor-pointer"
          >
            Clear all
          </button>
        )}
      </div>

      {/* CATEGORIES */}
      <div className="p-4">
        <button
          type="button"
          onClick={() => toggleSection('categories')}
          className="w-full flex items-center justify-between text-xs font-extrabold tracking-wider text-[#002F34] cursor-pointer"
        >
          <span>CATEGORIES</span>
          <ChevronUp
            className={`w-4 h-4 transition-transform ${collapsedSections.categories ? 'rotate-180' : ''}`}
          />
        </button>
        {!collapsedSections.categories && (
          <div className="mt-3 text-[13px] space-y-1">
            <NavLink
              page="home"
              onNavigate={onNavigate}
              className="text-[#5C7A7D] hover:text-[#002F34] block py-0.5 cursor-pointer"
            >
              — All Categories
            </NavLink>
            {config.parentCategoryLabel && (
              <div className="pl-2 text-[#5C7A7D] py-0.5">— {config.parentCategoryLabel}</div>
            )}
            <div className="pl-3 space-y-1 pt-1">
              {config.subCategories.map((sub) => {
                const active = filters.subCategory === sub.value;
                return (
                  <button
                    key={sub.value}
                    type="button"
                    onClick={() => setFilters((prev) => ({ ...prev, subCategory: sub.value }))}
                    className={`w-full px-2.5 py-1.5 rounded text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#E6F4F6] text-[#002F34] font-bold'
                        : 'text-[#33585C] hover:bg-[#F7F9FA]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="truncate">{sub.label}</span>
                      {sub.count !== undefined && (
                        <span className="text-[11px] text-[#5C7A7D] tabular-nums ml-2 shrink-0">
                          ({sub.count.toLocaleString('en-IN')})
                        </span>
                      )}
                    </div>
                    {sub.description && (
                      <p className="text-[10px] font-normal text-[#5C7A7D] truncate mt-0.5">
                        {sub.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* LOCATIONS */}
      <div className="p-4">
        <button
          type="button"
          onClick={() => toggleSection('locations')}
          className="w-full flex items-center justify-between text-xs font-extrabold tracking-wider text-[#002F34] cursor-pointer"
        >
          <span>LOCATIONS</span>
          <ChevronUp
            className={`w-4 h-4 transition-transform ${collapsedSections.locations ? 'rotate-180' : ''}`}
          />
        </button>
        {!collapsedSections.locations && (
          <div className="mt-3 text-[13px] space-y-1">
            <div className="text-[#5C7A7D]">— India</div>
            <div className="pl-2 text-[#5C7A7D]">
              — {selectedLocation.split(',')[1]?.trim() || 'Odisha'}
            </div>
            <button
              type="button"
              onClick={() => setFilters((prev) => ({ ...prev, area: 'all' }))}
              className={`w-full px-2.5 py-1.5 rounded text-left font-bold cursor-pointer ${
                filters.area === 'all' ? 'bg-[#E6F4F6] text-[#002F34]' : 'text-[#002F34] hover:bg-[#F7F9FA]'
              }`}
            >
              {cityName}
            </button>
            <div className="pl-3 space-y-0.5 pt-1">
              {areaList.map((area) => {
                const active = filters.area === area.label;
                return (
                  <button
                    key={area.label}
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({
                        ...prev,
                        area: prev.area === area.label ? 'all' : area.label,
                      }))
                    }
                    className={`w-full px-2 py-1 rounded text-left flex items-center justify-between text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#002F34] text-white font-semibold'
                        : 'text-[#33585C] hover:bg-[#F7F9FA]'
                    }`}
                  >
                    <span>{area.label}</span>
                    <span className={`tabular-nums ${active ? 'text-white/80' : 'text-[#5C7A7D]'}`}>
                      ({area.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* BUDGET / SALARY */}
      <div className="p-4">
        <button
          type="button"
          onClick={() => toggleSection('budget')}
          className="w-full flex items-center justify-between text-xs font-extrabold tracking-wider text-[#002F34] cursor-pointer"
        >
          <span>{config.budgetSectionTitle || 'BUDGET'}</span>
          <ChevronUp
            className={`w-4 h-4 transition-transform ${collapsedSections.budget ? 'rotate-180' : ''}`}
          />
        </button>
        {!collapsedSections.budget && (
          <div className="mt-3">
            <p className="text-xs text-[#5C7A7D] mb-2.5">Choose a range below</p>
            <div className="h-10 flex items-end gap-1 px-1 mb-3">
              {config.budgetHistogram.map((height, idx) => (
                <div
                  key={idx}
                  style={{ height: `${Math.max(18, height)}%` }}
                  className={`flex-1 rounded-t-[2px] ${
                    idx >= 2 && idx <= 6 ? 'bg-[#00A49F]' : 'bg-[#BAE6FD]'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <label className="block text-[10px] text-[#5C7A7D] mb-0.5">Min</label>
                <div className="flex items-center border border-[#D8DFE0] rounded px-2 h-8 bg-white">
                  <span className="text-xs text-[#5C7A7D] mr-1">₹</span>
                  <input
                    type="number"
                    value={filters.minBudget}
                    onChange={(e) => setFilters((p) => ({ ...p, minBudget: e.target.value }))}
                    className="w-full text-xs font-semibold text-[#002F34] tabular-nums focus:outline-none"
                  />
                </div>
              </div>
              <span className="text-xs text-[#5C7A7D] pt-4">to</span>
              <div className="flex-1">
                <label className="block text-[10px] text-[#5C7A7D] mb-0.5">Max</label>
                <div className="flex items-center border border-[#D8DFE0] rounded px-2 h-8 bg-white">
                  <span className="text-xs text-[#5C7A7D] mr-1">₹</span>
                  <input
                    type="number"
                    value={filters.maxBudget}
                    onChange={(e) => setFilters((p) => ({ ...p, maxBudget: e.target.value }))}
                    className="w-full text-xs font-semibold text-[#002F34] tabular-nums focus:outline-none"
                  />
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleApplyBudget}
              className="mt-3 w-full h-8 bg-[#002F34] hover:bg-[#00444B] text-white text-xs font-bold tracking-wider rounded-[4px] transition-colors cursor-pointer"
            >
              APPLY
            </button>
          </div>
        )}
      </div>

      {/* BRAND / PUBLISHER (only when category has brands) */}
      {config.brands.length > 0 && (
        <div className="p-4">
          <button
            type="button"
            onClick={() => toggleSection('brand')}
            className="w-full flex items-center justify-between text-xs font-extrabold tracking-wider text-[#002F34] cursor-pointer"
          >
            <span>{config.brandSectionTitle || 'BRAND'}</span>
            <ChevronUp
              className={`w-4 h-4 transition-transform ${collapsedSections.brand ? 'rotate-180' : ''}`}
            />
          </button>
          {!collapsedSections.brand && (
            <div className="mt-3">
              <div className="relative mb-2.5">
                <input
                  type="text"
                  value={brandSearch}
                  onChange={(e) => setBrandSearch(e.target.value)}
                  placeholder="Search Brand"
                  className="w-full h-8 pl-2.5 pr-7 text-xs border border-[#D8DFE0] rounded bg-white text-[#002F34] placeholder:text-[#5C7A7D] focus:outline-none focus:border-[#002F34]"
                />
                <Search className="w-3.5 h-3.5 text-[#5C7A7D] absolute right-2.5 top-2.5" />
              </div>
              <div className="space-y-1.5 max-h-[190px] overflow-y-auto pr-1">
                {visibleBrands.map((brand) => {
                  const checked = filters.brands.includes(brand.value);
                  return (
                    <label
                      key={brand.value}
                      className="flex items-center justify-between text-xs text-[#002F34] cursor-pointer py-0.5"
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleBrand(brand.value)}
                          className="w-3.5 h-3.5 accent-[#002F34] rounded cursor-pointer"
                        />
                        <span className={checked ? 'font-bold' : ''}>{brand.label}</span>
                      </span>
                      {brand.count !== undefined && (
                        <span className="text-[11px] text-[#5C7A7D] tabular-nums">
                          ({brand.count})
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* YEAR */}
      {showYearFilter && (
        <div className="p-4">
          <button
            type="button"
            onClick={() => toggleSection('year')}
            className="w-full flex items-center justify-between text-xs font-extrabold tracking-wider text-[#002F34] cursor-pointer"
          >
            <span>MODEL YEAR</span>
            <ChevronUp
              className={`w-4 h-4 transition-transform ${collapsedSections.year ? 'rotate-180' : ''}`}
            />
          </button>
          {!collapsedSections.year && (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <select
                value={filters.minYear}
                onChange={(e) => setFilters((p) => ({ ...p, minYear: e.target.value }))}
                aria-label="Minimum year"
                className="h-8 px-2 text-xs border border-[#D8DFE0] rounded bg-white text-[#002F34] focus:outline-none focus:border-[#002F34] cursor-pointer"
              >
                <option value="">Any Year</option>
                <option value="2018">2018 &amp; above</option>
                <option value="2020">2020 &amp; above</option>
                <option value="2021">2021 &amp; above</option>
                <option value="2022">2022 &amp; above</option>
                <option value="2023">2023 &amp; above</option>
              </select>
              <select
                value={filters.maxYear}
                onChange={(e) => setFilters((p) => ({ ...p, maxYear: e.target.value }))}
                aria-label="Maximum year"
                className="h-8 px-2 text-xs border border-[#D8DFE0] rounded bg-white text-[#002F34] focus:outline-none focus:border-[#002F34] cursor-pointer"
              >
                <option value="">2025 (Latest)</option>
                <option value="2024">Up to 2024</option>
                <option value="2023">Up to 2023</option>
                <option value="2022">Up to 2022</option>
              </select>
            </div>
          )}
        </div>
      )}

      {/* EXTRA CATEGORY-SPECIFIC FILTER GROUPS */}
      {config.extraFilterGroups.map((group) => (
        <div key={group.id} className="p-4">
          <button
            type="button"
            onClick={() => toggleSection(group.id)}
            className="w-full flex items-center justify-between text-xs font-extrabold tracking-wider text-[#002F34] cursor-pointer"
          >
            <span>{group.title}</span>
            <ChevronUp
              className={`w-4 h-4 transition-transform ${collapsedSections[group.id] ? 'rotate-180' : ''}`}
            />
          </button>
          {!collapsedSections[group.id] && (
            <div className="mt-3">
              {group.type === 'pill-toggle' ? (
                <div className="grid grid-cols-2 gap-1.5">
                  {group.options.map((opt) => {
                    const active = (filters.selectedGroups[group.id] || []).includes(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => toggleGroupOption(group.id, opt.value)}
                        className={`px-2.5 py-2 text-[11px] font-semibold rounded-[4px] border text-center leading-tight transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#002F34] text-white border-[#002F34]'
                            : 'bg-white text-[#002F34] border-[#D8DFE0] hover:border-[#002F34]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div
                  className={
                    group.id === 'transmissionFuel'
                      ? 'grid grid-cols-2 gap-x-2 gap-y-1.5'
                      : 'space-y-1.5'
                  }
                >
                  {group.options.map((opt) => {
                    const checked = (filters.selectedGroups[group.id] || []).includes(opt.value);
                    const isRadio = group.type === 'radio';
                    return (
                      <label
                        key={opt.value}
                        className="flex items-center justify-between text-xs text-[#002F34] cursor-pointer py-0.5"
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type={isRadio ? 'radio' : 'checkbox'}
                            name={isRadio ? group.id : undefined}
                            checked={checked}
                            onChange={() => toggleGroupOption(group.id, opt.value, isRadio)}
                            className="w-3.5 h-3.5 accent-[#002F34] cursor-pointer"
                          />
                          <span className={checked ? 'font-bold' : ''}>{opt.label}</span>
                        </span>
                        {opt.count !== undefined && (
                          <span className="text-[11px] text-[#5C7A7D] tabular-nums">
                            ({opt.count})
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <main className="max-w-[1440px] mx-auto px-4 lg:px-6 pt-4 pb-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5C7A7D] flex-wrap">
        {config.breadcrumb.map((crumb, idx) => {
          const isLast = idx === config.breadcrumb.length - 1;
          const label = crumb.label.replace('Bhubaneshwar', cityName);
          return (
            <React.Fragment key={crumb.label}>
              {idx > 0 && <ChevronRight className="w-3 h-3 shrink-0" />}
              {crumb.pageId && !isLast ? (
                <NavLink
                  page={crumb.pageId}
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  {label}
                </NavLink>
              ) : (
                <span className={isLast ? 'font-semibold text-[#002F34]' : ''}>{label}</span>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {/* Page Heading + Description */}
      <div className="mt-3 mb-5">
        <h1 className="font-display text-xl lg:text-2xl font-extrabold text-[#002F34] leading-snug">
          {formattedH1}
        </h1>
        <p className="text-xs text-[#5C7A7D] mt-1.5 max-w-5xl leading-relaxed">
          {descExpanded || formattedDesc.length <= 175
            ? formattedDesc
            : `${formattedDesc.slice(0, 175)}...`}{' '}
          {formattedDesc.length > 175 && (
            <button
              type="button"
              onClick={() => setDescExpanded((e) => !e)}
              className="font-bold text-[#002F34] hover:underline cursor-pointer"
            >
              {descExpanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </p>
      </div>

      {/* Main Split: Sidebar + Grid */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <div className="w-full lg:hidden flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((o) => !o)}
            className="px-4 py-2 bg-white border border-[#002F34] rounded text-xs font-bold text-[#002F34] flex items-center gap-2 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filters'}</span>
          </button>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-bold text-[#EF4444] underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Left Filter Sidebar */}
        <aside
          className={`w-full lg:w-[270px] xl:w-[285px] shrink-0 ${
            mobileFiltersOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          {SidebarContent}
        </aside>

        {/* Right Listings Column */}
        <div className="flex-1 min-w-0 w-full">
          {/* Toolbar: Count + Active Reset + Sort */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-[#D8DFE0]">
            <div className="flex items-center gap-3 flex-wrap">
              <p className="text-sm font-extrabold text-[#002F34] tracking-wide">
                {formattedCountHeader}
              </p>
              {categoryId === 'rent-vehicle' && (
                <span className="px-2 py-0.5 bg-[#E6F4F6] text-[#002F34] text-[11px] font-bold rounded-[3px]">
                  Commercial &amp; Private
                </span>
              )}
              {searchQuery.trim().length > 0 && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#E6F7F6] text-[#002F34] text-xs font-semibold rounded">
                  <span>Query: &ldquo;{searchQuery.trim()}&rdquo;</span>
                  <button
                    type="button"
                    onClick={onClearSearch}
                    aria-label="Clear search query"
                    className="hover:text-[#EF4444] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-bold text-[#00A49F] hover:text-[#002F34] underline cursor-pointer"
                >
                  Clear all filters
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-[#002F34] tracking-wide">SORT BY :</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort listings"
                className="bg-transparent font-semibold text-[#002F34] focus:outline-none cursor-pointer"
              >
                <option value="date_desc">Date Published</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Grid or Empty State */}
          {visibleListings.length === 0 ? (
            <div className="bg-white border border-[#D8DFE0] rounded-[6px] p-12 text-center">
              <h3 className="font-display text-lg font-bold text-[#002F34]">
                No matching listings found in {config.navLabel}
              </h3>
              <p className="text-sm text-[#5C7A7D] mt-1.5 max-w-md mx-auto">
                Try adjusting your budget range, clearing selected filters, or searching across all Quickx categories.
              </p>
              <div className="mt-5 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-5 py-2.5 bg-[#002F34] text-white text-xs font-bold rounded cursor-pointer"
                >
                  Reset All Filters
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="px-5 py-2.5 bg-white border border-[#002F34] text-[#002F34] text-xs font-bold rounded cursor-pointer"
                >
                  Back to Home
                </button>
              </div>
            </div>
          ) : (
            <>
              {categoryId === 'rent-vehicle' ? (
                <div className="space-y-8">
                  {/* Fleet Owners & Operators Promo Banner */}
                  <div className="bg-[#002F34] text-white rounded-[6px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#00444B]">
                    <div className="flex items-start sm:items-center gap-4">
                      <div className="w-12 h-12 rounded-[6px] bg-[#114247] border border-[#23E5DB]/30 flex items-center justify-center shrink-0">
                        <Bus className="w-6 h-6 text-[#FFCE32]" />
                      </div>
                      <div>
                        <p className="text-[11px] font-extrabold tracking-wider text-[#FFCE32] uppercase">
                          FLEET OWNERS &amp; OPERATORS · 0% Commission
                        </p>
                        <h3 className="font-display text-lg font-extrabold text-white mt-0.5 leading-snug">
                          {config.promoTitle}
                        </h3>
                        <p className="text-xs text-white/80 mt-1 max-w-xl leading-relaxed">
                          {config.promoSubtitle.replace('{city}', cityName)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenSellPage}
                      className="px-5 py-2.5 bg-[#FFCE32] hover:bg-[#F5C324] text-[#002F34] font-display font-extrabold text-xs tracking-wide rounded-[4px] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      {config.promoCta}
                    </button>
                  </div>

                  {/* Grouped Sections: BUSES, CARS, AUTOS */}
                  {[
                    {
                      subValue: 'Rent-BUSES',
                      heading: 'BUSES',
                      subHeading: `Rent-Buses / Luxury Coaches & Tempo Travellers in ${cityName}`,
                      countText: '140 Available',
                      viewAllText: 'View All Buses',
                      icon: <Bus className="w-4 h-4 text-white" />,
                    },
                    {
                      subValue: 'Rent-CARS',
                      heading: 'CARS',
                      subHeading: 'Rent-Cars / Self-Drive & Chauffeur Cabs, Hatchbacks & SUVs',
                      countText: '280 Available',
                      viewAllText: 'View All Cars',
                      icon: <Car className="w-4 h-4 text-white" />,
                    },
                    {
                      subValue: 'Rent-AUTOS',
                      heading: 'AUTOS',
                      subHeading: 'Rent-Autos / Passenger, Cargo & Electric Auto Rickshaws',
                      countText: '160 Available',
                      viewAllText: 'View All Autos',
                      icon: <Zap className="w-4 h-4 text-white" />,
                    },
                  ].map((section) => {
                    const sectionItems = visibleListings.filter(
                      (item) => item.subCategory === section.subValue
                    );
                    if (sectionItems.length === 0) return null;
                    const isSingleSub = filters.subCategory === section.subValue;

                    return (
                      <section key={section.subValue}>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 pb-2 border-b border-[#EBEEEF]">
                          <div className="flex items-center gap-2.5">
                            <span className="w-8 h-8 rounded-[6px] bg-[#002F34] flex items-center justify-center shrink-0 shadow-xs">
                              {section.icon}
                            </span>
                            <div>
                              <h2 className="font-display text-base font-extrabold text-[#002F34] tracking-wide leading-tight">
                                {section.heading}
                              </h2>
                              <p className="text-[11px] text-[#5C7A7D]">{section.subHeading}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 text-xs">
                            <span className="px-2 py-0.5 rounded-[3px] bg-[#EBEEEF] font-bold text-[#002F34] text-[11px] tabular-nums">
                              {isSingleSub ? `${sectionItems.length} Shown` : section.countText}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setFilters((prev) => ({
                                  ...prev,
                                  subCategory: isSingleSub ? 'all' : section.subValue,
                                }))
                              }
                              className="font-bold text-[#00A49F] hover:text-[#002F34] hover:underline cursor-pointer whitespace-nowrap"
                            >
                              {isSingleSub ? 'Show All Vehicles' : `${section.viewAllText} >`}
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                          {sectionItems.map((item) => (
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
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {firstBatch.slice(0, 4).map((item) => (
                    <ListingCard
                      key={item.id}
                      item={item}
                      isWishlisted={wishlistIds.includes(item.id)}
                      onToggleWishlist={onToggleWishlist}
                      onSelect={onSelectListing}
                    />
                  ))}

                  {/* Slot 5 for Jobs or Slot 8 for standard categories */}
                  {categoryId === 'jobs' && visibleListings.length >= 4 && (
                    <PromoSellCard
                      variant="category"
                      categoryId={categoryId}
                      title={config.promoTitle.replace('{city}', cityName)}
                      subtitle={config.promoSubtitle}
                      ctaLabel={config.promoCta}
                      onStartSelling={onOpenSellPage}
                    />
                  )}

                  {firstBatch.slice(4).map((item) => (
                    <ListingCard
                      key={item.id}
                      item={item}
                      isWishlisted={wishlistIds.includes(item.id)}
                      onToggleWishlist={onToggleWishlist}
                      onSelect={onSelectListing}
                    />
                  ))}

                  {categoryId !== 'jobs' && visibleListings.length >= 4 && (
                    <PromoSellCard
                      variant="category"
                      categoryId={categoryId}
                      title={config.promoTitle.replace('{city}', cityName)}
                      subtitle={config.promoSubtitle.replace('{city}', cityName)}
                      ctaLabel={config.promoCta}
                      onStartSelling={onOpenSellPage}
                    />
                  )}

                  {secondBatch.map((item) => (
                    <ListingCard
                      key={item.id}
                      item={item}
                      isWishlisted={wishlistIds.includes(item.id)}
                      onToggleWishlist={onToggleWishlist}
                      onSelect={onSelectListing}
                    />
                  ))}
                </div>
              )}

              {(visibleLimit < filteredListings.length || categoryId === 'rent-vehicle') && (
                <div className="flex flex-col items-center justify-center mt-10 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (visibleLimit < filteredListings.length) {
                        setVisibleLimit((v) => v + 9);
                      } else if (categoryId === 'rent-vehicle' && hasActiveFilters) {
                        resetAllFilters();
                      } else {
                        onOpenSellPage();
                      }
                    }}
                    className={
                      categoryId === 'rent-vehicle'
                        ? 'px-8 py-3 bg-[#002F34] hover:bg-[#00444B] text-white font-display font-extrabold text-xs tracking-wider rounded-[4px] transition-colors cursor-pointer uppercase'
                        : 'px-6 py-2.5 bg-white border-2 border-[#002F34] hover:bg-[#002F34] hover:text-white text-[#002F34] font-display font-bold text-sm rounded-[4px] transition-colors cursor-pointer'
                    }
                  >
                    {categoryId === 'rent-vehicle'
                      ? visibleLimit < filteredListings.length
                        ? 'LOAD MORE RENTAL VEHICLES'
                        : hasActiveFilters
                          ? 'SHOW ALL RENTAL VEHICLES'
                          : 'LOAD MORE RENTAL VEHICLES'
                      : 'Load more'}
                  </button>
                  {categoryId === 'rent-vehicle' && (
                    <p className="text-[11px] text-[#5C7A7D] tabular-nums">
                      Showing {visibleListings.length} of 580 rental listings
                    </p>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
};
