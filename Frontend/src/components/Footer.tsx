import React from 'react';
import { Facebook, Instagram, Youtube, Twitter, MessageSquare, Linkedin, Smartphone, QrCode } from 'lucide-react';
import { PageId } from '../types/marketplace';
import { CATEGORY_CONFIGS } from '../data/categories';
import { extractCityName } from '../utils/format';
import { NavLink } from './NavLink';

interface FooterProps {
  activePage: PageId;
  selectedLocation: string;
  onNavigate: (page: PageId) => void;
  onLocationChange: (loc: string) => void;
  onQuickSearch: (term: string, targetPage?: PageId) => void;
}

const POPULAR_CITIES = [
  { label: 'Kolkata', full: 'Kolkata, West Bengal' },
  { label: 'Mumbai', full: 'Mumbai, Maharashtra' },
  { label: 'Chennai', full: 'Chennai, Tamil Nadu' },
  { label: 'Pune', full: 'Pune, Maharashtra' },
];

const TRENDING_CITIES = [
  { label: 'Bhubaneshwar', full: 'Bhubaneshwar, Odisha' },
  { label: 'Hyderabad', full: 'Hyderabad, Telangana' },
  { label: 'Bengaluru', full: 'Bengaluru, Karnataka' },
  { label: 'Delhi NCR', full: 'Delhi NCR' },
];

export const Footer: React.FC<FooterProps> = ({
  activePage,
  selectedLocation,
  onNavigate,
  onLocationChange,
  onQuickSearch,
}) => {
  const cityName = extractCityName(selectedLocation);
  const isHomeOrSearch = activePage === 'home' || activePage === 'search' || activePage === 'post';
  const catConfig =
    activePage !== 'home' && activePage !== 'search' && activePage !== 'post'
      ? CATEGORY_CONFIGS[activePage]
      : null;

  return (
    <footer className="mt-8">
      {/* Category-Specific Popular Searches Strip (Images 2–9) */}
      {catConfig && activePage !== 'home' && activePage !== 'search' && activePage !== 'post' && (
        <div className="bg-white border-t border-[#D8DFE0]">
          <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-5">
            <h3 className="text-[11px] font-extrabold tracking-wider text-[#002F34] uppercase mb-3">
              {catConfig.popularSearchesHeading.replace('{CITY}', cityName.toUpperCase())}
            </h3>
            <div className="flex flex-wrap gap-2">
              {catConfig.popularSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => onQuickSearch(term, activePage)}
                  className="px-3 py-1.5 bg-[#F2F4F5] hover:bg-[#E6F7F6] border border-[#D8DFE0] rounded-[4px] text-xs font-medium text-[#002F34] transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* App Download Banner (Home Page & Mobile Phones Page, matching Image 1 & Image 2) */}
      {(activePage === 'home' || activePage === 'phones') && (
        <div className="bg-[#F7F9FA] border-t border-[#D8DFE0]">
          <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {/* Stylized Phone App Preview */}
              <div className="hidden sm:flex items-center gap-3">
                <div className="w-[104px] h-[146px] bg-[#002F34] rounded-xl p-2 flex flex-col justify-between text-white shadow-md">
                  <span className="font-display font-extrabold text-xs tracking-tight">
                    QUICK<span className="text-[#23E5DB]">X</span>
                  </span>
                  <div className="grid grid-cols-2 gap-1">
                    <span className="bg-white/15 rounded px-1 py-1 text-[8px] text-center">Cars</span>
                    <span className="bg-white/15 rounded px-1 py-1 text-[8px] text-center">Mobiles</span>
                    <span className="bg-white/15 rounded px-1 py-1 text-[8px] text-center">Sofas</span>
                    <span className="bg-white/15 rounded px-1 py-1 text-[8px] text-center">Bikes</span>
                  </div>
                  <span className="bg-[#FFCE32] text-[#002F34] text-[8px] font-bold rounded py-1 text-center">
                    Post Quick Ad
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl lg:text-2xl font-extrabold text-[#002F34] tracking-tight">
                  TRY THE QUICKX APP
                </h3>
                <p className="text-sm text-[#33585C] mt-1 max-w-md">
                  Buy, sell and find just about anything using the app on your mobile phone with quick alerts and real-time chat.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div>
                <p className="text-[11px] font-extrabold tracking-wider text-[#002F34] mb-2">
                  GET YOUR APP TODAY
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('phones')}
                    className="px-3.5 py-2 bg-[#002F34] hover:bg-[#00444B] text-white rounded flex items-center gap-2 text-left cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4 shrink-0" />
                    <div>
                      <span className="block text-[9px] leading-none text-white/75">Download on the</span>
                      <span className="block text-xs font-bold leading-tight">App Store</span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('electronics')}
                    className="px-3.5 py-2 bg-[#002F34] hover:bg-[#00444B] text-white rounded flex items-center gap-2 text-left cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4 shrink-0" />
                    <div>
                      <span className="block text-[9px] leading-none text-white/75">GET IT ON</span>
                      <span className="block text-xs font-bold leading-tight">Google Play</span>
                    </div>
                  </button>
                </div>
              </div>

              {activePage === 'home' && (
                <div className="hidden lg:flex items-center gap-2.5 bg-white border border-[#D8DFE0] rounded p-2.5">
                  <QrCode className="w-10 h-10 text-[#002F34]" />
                  <div className="text-[11px] leading-tight">
                    <p className="font-bold text-[#002F34]">Scan to get Quickx App</p>
                    <p className="text-[#5C7A7D]">Fast &amp; Safe</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Multi-Column Footer Directory (Adapts between Home vs Category Pages) */}
      <div className="bg-[#EBEEEF] border-t border-[#D8DFE0]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {/* Column 1 */}
          <div>
            <h4 className="text-xs font-extrabold tracking-wider text-[#002F34] mb-3">
              POPULAR LOCATIONS
            </h4>
            <ul className="space-y-1.5 text-xs text-[#5C7A7D]">
              {POPULAR_CITIES.map((c) => (
                <li key={c.label}>
                  <button
                    type="button"
                    onClick={() => onLocationChange(c.full)}
                    className="hover:text-[#002F34] hover:underline cursor-pointer"
                  >
                    {c.label}
                  </button>
                </li>
              ))}
              {isHomeOrSearch && (
                <>
                  <li>
                    <button
                      type="button"
                      onClick={() => onLocationChange('Delhi NCR')}
                      className="hover:text-[#002F34] hover:underline cursor-pointer"
                    >
                      Delhi NCR
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onLocationChange('Bengaluru, Karnataka')}
                      className="hover:text-[#002F34] hover:underline cursor-pointer"
                    >
                      Bangalore
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-xs font-extrabold tracking-wider text-[#002F34] mb-3">
              TRENDING LOCATIONS
            </h4>
            <ul className="space-y-1.5 text-xs text-[#5C7A7D]">
              {TRENDING_CITIES.map((c) => (
                <li key={c.label}>
                  <button
                    type="button"
                    onClick={() => onLocationChange(c.full)}
                    className={`hover:text-[#002F34] hover:underline cursor-pointer ${
                      cityName === c.label ? 'font-bold text-[#002F34]' : ''
                    }`}
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Page-Aware Categories / About Us */}
          <div>
            <h4 className="text-xs font-extrabold tracking-wider text-[#002F34] mb-3">
              {catConfig ? `${catConfig.navLabel.toUpperCase()} & ABOUT` : 'ABOUT US'}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#5C7A7D]">
              <li>
                <NavLink
                  page="home"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  {catConfig ? catConfig.footerAboutLabel : 'About Quickx Group'}
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="cars"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Quickx Used Cars
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="phones"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Quickx Certified Mobiles
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="motorcycles"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Quickx Bikes &amp; Scooters
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="furniture"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Quickx Furniture &amp; Decor
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Column 4: Support / Category Quick Links */}
          <div>
            <h4 className="text-xs font-extrabold tracking-wider text-[#002F34] mb-3">
              {isHomeOrSearch ? 'QUICKX SUPPORT' : 'QUICKX'}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#5C7A7D]">
              <li>
                <NavLink
                  page="bicycles"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Bicycles &amp; E-Bikes
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="appliances"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Fridge &amp; Washing Machines
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="electronics"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Consumer Electronics
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="rooms"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Rooms, Plots &amp; Rentals
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="hobbies"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Books, Sports &amp; Hobbies
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="fashion"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Fashion &amp; Apparel
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="jobs"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Jobs &amp; Vacancies
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="pets"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Pets &amp; Pet Care
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="ev-autos"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  EV Auto &amp; E-Rickshaws
                </NavLink>
              </li>
              <li>
                <NavLink
                  page="rent-vehicle"
                  onNavigate={onNavigate}
                  className="hover:text-[#002F34] hover:underline cursor-pointer"
                >
                  Rent-Vehicle (Buses, Cars &amp; Autos)
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Column 5: Follow Us */}
          <div>
            <h4 className="text-xs font-extrabold tracking-wider text-[#002F34] mb-3">
              FOLLOW US
            </h4>
            <div className="flex items-center gap-2">
              {[
                { icon: <Facebook className="w-3.5 h-3.5" />, label: 'Facebook' },
                { icon: <Instagram className="w-3.5 h-3.5" />, label: 'Instagram' },
                { icon: <Youtube className="w-3.5 h-3.5" />, label: 'YouTube' },
                { icon: <Twitter className="w-3.5 h-3.5" />, label: 'X' },
                { icon: <MessageSquare className="w-3.5 h-3.5" />, label: 'WhatsApp' },
                { icon: <Linkedin className="w-3.5 h-3.5" />, label: 'LinkedIn' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#social"
                  onClick={(e) => e.preventDefault()}
                  aria-label={s.label}
                  className="w-7 h-7 rounded-full bg-[#002F34]/10 hover:bg-[#002F34] text-[#002F34] hover:text-white flex items-center justify-center transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>

            {isHomeOrSearch ? (
              <div className="mt-4 text-[11px] text-[#5C7A7D] leading-relaxed">
                <p className="font-semibold text-[#002F34]">Customer Care: 1800-103-3456</p>
                <p>Mon - Sun (9:00 AM - 7:00 PM)</p>
              </div>
            ) : (
              <div className="mt-4 flex flex-col gap-1.5 max-w-[140px]">
                <button
                  type="button"
                  onClick={() => onNavigate('electronics')}
                  className="px-3 py-1.5 bg-[#002F34] text-white rounded text-[10px] font-bold text-left cursor-pointer"
                >
                  GET IT ON Google Play
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('phones')}
                  className="px-3 py-1.5 bg-[#002F34] text-white rounded text-[10px] font-bold text-left cursor-pointer"
                >
                  Download on App Store
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Legal & Group Bar (Different between Home Page & Category Pages!) */}
      <div className="bg-[#002F34] text-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          {isHomeOrSearch ? (
            <>
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-display font-extrabold text-[#23E5DB] tracking-wider">
                  QUICKX GROUP
                </span>
                <span className="text-white/30">|</span>
                <NavLink page="cars" onNavigate={onNavigate} className="hover:text-[#23E5DB] cursor-pointer">
                  CarWale
                </NavLink>
                <NavLink page="motorcycles" onNavigate={onNavigate} className="hover:text-[#23E5DB] cursor-pointer">
                  BikeWale
                </NavLink>
                <NavLink page="cars" onNavigate={onNavigate} className="hover:text-[#23E5DB] cursor-pointer">
                  CarTrade
                </NavLink>
                <NavLink page="electronics" onNavigate={onNavigate} className="hover:text-[#23E5DB] cursor-pointer">
                  MobilityTech
                </NavLink>
              </div>
              <p className="text-white/80 text-[11px]">
                Help · Sitemap | All rights reserved &copy; 2006-2026 Quickx India Classifieds
              </p>
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-display font-extrabold tracking-wider">
                  CARTRADE TECH GROUP
                </span>
                <span className="text-white/30">|</span>
                <NavLink
                  page="home"
                  onNavigate={onNavigate}
                  className="font-extrabold text-[#23E5DB] cursor-pointer"
                >
                  QUICKX
                </NavLink>
                <NavLink page="cars" onNavigate={onNavigate} className="hover:text-[#23E5DB] cursor-pointer">
                  carwale
                </NavLink>
                <NavLink page="motorcycles" onNavigate={onNavigate} className="hover:text-[#23E5DB] cursor-pointer">
                  bikewale
                </NavLink>
                <NavLink page="cars" onNavigate={onNavigate} className="hover:text-[#23E5DB] cursor-pointer">
                  CarTrade
                </NavLink>
                <NavLink page="bicycles" onNavigate={onNavigate} className="hover:text-[#23E5DB] cursor-pointer">
                  MOBILITY OUTLOOK
                </NavLink>
              </div>
              <p className="text-white/80 text-[11px]">
                All rights reserved &copy; 2006-2026 Quickx India · {catConfig?.navLabel}
              </p>
            </>
          )}
        </div>
      </div>
    </footer>
  );
};
