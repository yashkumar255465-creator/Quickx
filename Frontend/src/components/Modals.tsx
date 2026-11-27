import React, { useEffect, useState } from 'react';
import {
  X,
  Heart,
  MapPin,
  ShieldCheck,
  MessageCircle,
  Send,
  Trash2,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import { ChatThread, ListingItem } from '../types/marketplace';
import { CATEGORY_CONFIGS } from '../data/categories';
import { formatINR } from '../utils/format';

/* ================= LISTING DETAIL MODAL ================= */
interface ListingDetailModalProps {
  listing: ListingItem | null;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onClose: () => void;
  onStartChat: (listing: ListingItem, initialMessage?: string) => void;
  onBookRental?: (payload: {
    listing: ListingItem;
    customerName: string;
    customerPhone: string;
    rentalMode: string;
    pickupDate: string;
    days: number;
  }) => Promise<string | void> | void;
}

export const ListingDetailModal: React.FC<ListingDetailModalProps> = ({
  listing,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onStartChat,
  onBookRental,
}) => {
  const [offerPrice, setOfferPrice] = useState('');
  const [bookingName, setBookingName] = useState('Bikram K');
  const [bookingPhone, setBookingPhone] = useState('+919555436028');
  const [bookingMode, setBookingMode] = useState('With Driver');
  const [pickupDate, setPickupDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [rentalDays, setRentalDays] = useState(2);
  const [bookingConfirmedId, setBookingConfirmedId] = useState<string | null>(null);
  const [submittingBooking, setSubmittingBooking] = useState(false);

  useEffect(() => {
    setBookingConfirmedId(null);
    setBookingMode(listing?.rentalDuration || 'With Driver');
  }, [listing?.id, listing?.rentalDuration]);

  if (!listing) return null;

  const catLabel = CATEGORY_CONFIGS[listing.categoryPage].navLabel;

  const detailSpecs: { label: string; value: string }[] = [
    { label: 'Category', value: `${catLabel} · ${listing.subCategory}` },
    listing.brand ? { label: 'Brand', value: listing.brand } : null,
    listing.year ? { label: 'Model Year', value: String(listing.year) } : null,
    listing.kmsDriven ? { label: 'KM Driven', value: listing.kmsDriven } : null,
    listing.owners ? { label: 'No. of Owners', value: listing.owners } : null,
    listing.fuelType ? { label: 'Fuel Type', value: listing.fuelType } : null,
    listing.transmission ? { label: 'Transmission', value: listing.transmission } : null,
    listing.storage ? { label: 'Storage', value: listing.storage } : null,
    listing.engineCC ? { label: 'Engine Capacity', value: listing.engineCC } : null,
    listing.driveType ? { label: 'Drive Type', value: listing.driveType } : null,
    listing.cycleType ? { label: 'Cycle Type', value: listing.cycleType } : null,
    listing.wheelSize ? { label: 'Wheel Size', value: listing.wheelSize } : null,
    listing.capacity ? { label: 'Capacity', value: listing.capacity } : null,
    listing.energyRating ? { label: 'Energy Rating', value: listing.energyRating } : null,
    listing.material ? { label: 'Material', value: listing.material } : null,
    listing.jobType ? { label: 'Job Type', value: listing.jobType } : null,
    listing.salaryPeriod ? { label: 'Salary Period', value: listing.salaryPeriod } : null,
    listing.recruiterStatus ? { label: 'Recruiter Status', value: listing.recruiterStatus } : null,
    listing.genderFit ? { label: 'Gender / Fit', value: listing.genderFit } : null,
    listing.size ? { label: 'Size', value: listing.size } : null,
    listing.itemType ? { label: 'Item Type', value: listing.itemType } : null,
    listing.popularInterest ? { label: 'Popular Interest', value: listing.popularInterest } : null,
    listing.petType ? { label: 'Pet Category', value: listing.petType } : null,
    listing.petAgeGroup ? { label: 'Age Group', value: listing.petAgeGroup } : null,
    listing.petHealth ? { label: 'Vaccination & Health', value: listing.petHealth } : null,
    listing.vehicleType ? { label: 'Vehicle Type', value: listing.vehicleType } : null,
    listing.batteryType ? { label: 'Battery Type', value: listing.batteryType } : null,
    listing.verificationPermits
      ? { label: 'Verification & Permits', value: listing.verificationPermits }
      : null,
    listing.rentalDuration ? { label: 'Rental Duration / Type', value: listing.rentalDuration } : null,
    listing.transmissionFuel
      ? { label: 'Transmission & Fuel', value: listing.transmissionFuel }
      : null,
    listing.seatingCapacity ? { label: 'Seating / Capacity', value: listing.seatingCapacity } : null,
    { label: 'Condition', value: listing.condition },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#D8DFE0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white border-b border-[#EBEEEF] px-5 py-3.5 flex items-center justify-between">
          <span className="text-xs font-bold text-[#5C7A7D] uppercase tracking-wider">
            {catLabel} · {listing.subCategory}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleWishlist(listing.id)}
              className="px-3 py-1.5 rounded border border-[#D8DFE0] hover:border-[#002F34] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${
                  isWishlisted ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#002F34]'
                }`}
              />
              <span>{isWishlisted ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 rounded hover:bg-[#F2F4F5] text-[#002F34] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Photo + Description */}
          <div className="md:col-span-7 space-y-4">
            <div className="aspect-[4/3] w-full rounded-md overflow-hidden bg-[#EBEEEF] border border-[#D8DFE0]">
              <img
                src={listing.image}
                alt={listing.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="border border-[#E5E7EB] rounded-md p-4">
              <h3 className="font-display text-sm font-bold text-[#002F34] uppercase tracking-wide mb-3">
                Specifications &amp; Details
              </h3>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                {detailSpecs.map((s) => (
                  <div key={s.label}>
                    <dt className="text-[#5C7A7D]">{s.label}</dt>
                    <dd className="font-semibold text-[#002F34] mt-0.5">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border border-[#E5E7EB] rounded-md p-4">
              <h3 className="font-display text-sm font-bold text-[#002F34] uppercase tracking-wide mb-2">
                Description
              </h3>
              <p className="text-sm text-[#33585C] leading-relaxed">{listing.description}</p>
            </div>
          </div>

          {/* Right Contiguous Purchase / Seller Action Module */}
          <div className="md:col-span-5 space-y-4">
            <div className="border border-[#D8DFE0] rounded-md p-4 bg-[#F7F9FA]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#002F34] tabular-nums">
                    {listing.salaryRangeText || formatINR(listing.price, listing.priceSuffix)}
                  </p>
                  {listing.salaryPeriod && (
                    <span className="text-xs font-semibold text-[#5C7A7D]">
                      | {listing.salaryPeriod}
                    </span>
                  )}
                </div>
                {listing.featured && (
                  <span className="px-2 py-0.5 bg-[#FFCE32] text-[#002F34] text-[10px] font-extrabold rounded">
                    FEATURED
                  </span>
                )}
              </div>
              <h2 className="font-display text-lg font-bold text-[#002F34] mt-2 leading-snug">
                {listing.title}
              </h2>
              {listing.specsLine && (
                <p className="text-xs text-[#5C7A7D] mt-1">{listing.specsLine}</p>
              )}
              <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#5C7A7D]">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#002F34]" />
                  <span>{listing.location}</span>
                </span>
                <span>{listing.dateLabel}</span>
              </div>
            </div>

            {/* Seller Card */}
            <div className="border border-[#D8DFE0] rounded-md p-4 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-full bg-[#002F34] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                  {listing.sellerName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#002F34] flex items-center gap-1.5">
                    <span>{listing.sellerName}</span>
                    <ShieldCheck className="w-4 h-4 text-[#00A49F]" />
                  </p>
                  <p className="text-xs text-[#5C7A7D]">{listing.sellerSince}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onStartChat(
                    listing,
                    listing.categoryPage === 'jobs'
                      ? `Hi ${listing.sellerName}, I would like to apply for "${listing.title}".`
                      : listing.categoryPage === 'rent-vehicle'
                        ? `Hi ${listing.sellerName}, I would like to book "${listing.title}" on rent. Is it available?`
                        : `Hi ${listing.sellerName}, is "${listing.title}" still available?`
                  )
                }
                className="w-full py-2.5 px-4 bg-[#002F34] hover:bg-[#00444B] text-white font-display font-bold text-sm rounded-[4px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {listing.categoryPage === 'jobs'
                    ? 'Apply / Message Recruiter'
                    : listing.categoryPage === 'rent-vehicle'
                      ? 'Book / Message Fleet Owner'
                      : 'Chat with Seller'}
                </span>
              </button>

              {/* Instant Rental Booking Panel for Rent-Vehicle */}
              {listing.categoryPage === 'rent-vehicle' && (
                <div className="pt-3 border-t border-[#EBEEEF]">
                  <p className="text-xs font-extrabold text-[#002F34] uppercase tracking-wider flex items-center gap-1.5 mb-2">
                    <Calendar className="w-3.5 h-3.5 text-[#00A49F]" />
                    <span>Reserve Rental Vehicle</span>
                  </p>
                  {bookingConfirmedId ? (
                    <div className="p-3 rounded bg-[#E6F7F6] border border-[#00A49F]/40 text-xs text-[#002F34] space-y-1">
                      <p className="font-bold flex items-center gap-1.5 text-[#0D7C77]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Booking Request Saved ({bookingConfirmedId})</span>
                      </p>
                      <p className="text-[11px] text-[#33585C]">
                        {rentalDays} day(s) · {bookingMode} · Pickup {pickupDate}. Estimated fare:{' '}
                        <strong>
                          ₹ {(listing.price * Math.max(1, rentalDays)).toLocaleString('en-IN')}
                        </strong>
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (!bookingName.trim() || !bookingPhone.trim()) return;
                        setSubmittingBooking(true);
                        try {
                          const refId = await onBookRental?.({
                            listing,
                            customerName: bookingName.trim(),
                            customerPhone: bookingPhone.trim(),
                            rentalMode: bookingMode,
                            pickupDate,
                            days: Math.max(1, rentalDays),
                          });
                          setBookingConfirmedId(
                            typeof refId === 'string' && refId
                              ? refId
                              : `RB-${Date.now().toString().slice(-5)}`
                          );
                        } finally {
                          setSubmittingBooking(false);
                        }
                      }}
                      className="space-y-2"
                    >
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-semibold text-[#5C7A7D] mb-0.5">
                            Pickup Date
                          </label>
                          <input
                            type="date"
                            value={pickupDate}
                            onChange={(e) => setPickupDate(e.target.value)}
                            className="w-full h-8 px-2 text-xs border border-[#D8DFE0] rounded bg-white text-[#002F34]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-semibold text-[#5C7A7D] mb-0.5">
                            Duration (Days)
                          </label>
                          <input
                            type="number"
                            min={1}
                            max={60}
                            value={rentalDays}
                            onChange={(e) => setRentalDays(Math.max(1, Number(e.target.value) || 1))}
                            className="w-full h-8 px-2 text-xs border border-[#D8DFE0] rounded bg-white text-[#002F34] tabular-nums"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={bookingMode}
                          onChange={(e) => setBookingMode(e.target.value)}
                          className="h-8 px-2 text-xs border border-[#D8DFE0] rounded bg-white text-[#002F34]"
                        >
                          <option value="With Driver">With Driver</option>
                          <option value="Self-Drive">Self-Drive</option>
                          <option value="Daily Rental">Daily Rental</option>
                          <option value="Monthly / Lease">Monthly / Lease</option>
                          <option value="Outstation & Tour">Outstation &amp; Tour</option>
                        </select>
                        <input
                          type="tel"
                          value={bookingPhone}
                          onChange={(e) => setBookingPhone(e.target.value)}
                          placeholder="Phone number"
                          className="h-8 px-2 text-xs border border-[#D8DFE0] rounded bg-white text-[#002F34]"
                        />
                      </div>
                      <input
                        type="text"
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full h-8 px-2 text-xs border border-[#D8DFE0] rounded bg-white text-[#002F34]"
                      />
                      <button
                        type="submit"
                        disabled={submittingBooking}
                        className="w-full py-2 px-3 bg-[#FFCE32] hover:bg-[#F5C324] text-[#002F34] font-display font-extrabold text-xs tracking-wide rounded-[4px] cursor-pointer transition-colors"
                      >
                        {submittingBooking
                          ? 'SAVING BOOKING...'
                          : `BOOK NOW · EST. ₹ ${(listing.price * Math.max(1, rentalDays)).toLocaleString('en-IN')}`}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Make an Offer (hidden for job vacancies) */}
              {listing.categoryPage !== 'jobs' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!offerPrice.trim()) return;
                    onStartChat(
                      listing,
                      `Hi ${listing.sellerName}, I would like to offer ₹ ${Number(
                        offerPrice
                      ).toLocaleString('en-IN')} for "${listing.title}".`
                    );
                  }}
                  className="pt-2 border-t border-[#EBEEEF]"
                >
                  <label className="block text-xs font-bold text-[#002F34] mb-1.5">
                    Make a Quick Offer (₹)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={offerPrice}
                      onChange={(e) => setOfferPrice(e.target.value)}
                      placeholder={String(Math.max(100, Math.round(listing.price * 0.9)))}
                      className="flex-1 h-9 px-3 text-sm border border-[#D8DFE0] rounded bg-white text-[#002F34] tabular-nums focus:outline-none focus:border-[#002F34]"
                    />
                    <button
                      type="submit"
                      className="px-4 h-9 bg-[#FFCE32] hover:bg-[#F5C324] text-[#002F34] font-bold text-xs rounded border border-[#002F34] cursor-pointer"
                    >
                      Send Offer
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================= WISHLIST DRAWER ================= */
interface WishlistDrawerProps {
  open: boolean;
  items: ListingItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onSelect: (item: ListingItem) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  items,
  onClose,
  onRemove,
  onSelect,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-end" onClick={onClose}>
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#D8DFE0] flex items-center justify-between">
          <h2 className="font-display text-lg font-extrabold text-[#002F34]">
            Saved Wishlist ({items.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-[#F2F4F5] cursor-pointer"
            aria-label="Close wishlist"
          >
            <X className="w-5 h-5 text-[#002F34]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="w-10 h-10 text-[#D8DFE0] mx-auto mb-3" />
              <p className="font-display font-bold text-[#002F34]">Your wishlist is empty</p>
              <p className="text-xs text-[#5C7A7D] mt-1">
                Tap the heart icon on any listing to save it here.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="border border-[#D8DFE0] rounded-md p-3 flex items-center gap-3 hover:border-[#002F34] transition-colors"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  onClick={() => {
                    onClose();
                    onSelect(item);
                  }}
                  className="w-20 h-16 object-cover rounded cursor-pointer shrink-0"
                />
                <div
                  className="flex-1 min-w-0 cursor-pointer"
                  onClick={() => {
                    onClose();
                    onSelect(item);
                  }}
                >
                  <p className="font-display font-extrabold text-sm text-[#002F34] tabular-nums">
                    {formatINR(item.price, item.priceSuffix)}
                  </p>
                  <p className="text-xs font-medium text-[#002F34] truncate mt-0.5">{item.title}</p>
                  <p className="text-[11px] text-[#5C7A7D] truncate">{item.area}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label="Remove from wishlist"
                  className="p-2 text-[#5C7A7D] hover:text-[#EF4444] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* ================= CHAT DRAWER ================= */
interface ChatDrawerProps {
  open: boolean;
  threads: ChatThread[];
  activeThreadId: string | null;
  onSelectThread: (listingId: string) => void;
  onSendMessage: (listingId: string, text: string) => void;
  onClose: () => void;
}

export const ChatDrawer: React.FC<ChatDrawerProps> = ({
  open,
  threads,
  activeThreadId,
  onSelectThread,
  onSendMessage,
  onClose,
}) => {
  const [draft, setDraft] = useState('');

  if (!open) return null;

  const activeThread =
    threads.find((t) => t.listingId === activeThreadId) || threads[0] || null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !draft.trim()) return;
    onSendMessage(activeThread.listingId, draft.trim());
    setDraft('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-end" onClick={onClose}>
      <div
        className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#D8DFE0] flex items-center justify-between">
          <h2 className="font-display text-lg font-extrabold text-[#002F34]">
            Quickx Chat ({threads.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-[#F2F4F5] cursor-pointer"
            aria-label="Close chat"
          >
            <X className="w-5 h-5 text-[#002F34]" />
          </button>
        </div>

        {threads.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <MessageCircle className="w-12 h-12 text-[#D8DFE0] mb-3" />
            <p className="font-display font-bold text-[#002F34]">No active seller chats yet</p>
            <p className="text-xs text-[#5C7A7D] mt-1 max-w-xs">
              Open any listing and click &ldquo;Chat with Seller&rdquo; to inquire or make an offer.
            </p>
          </div>
        ) : (
          <div className="flex-1 flex min-h-0">
            {/* Thread List */}
            <div className="w-48 sm:w-60 border-r border-[#D8DFE0] overflow-y-auto divide-y divide-[#F2F4F5]">
              {threads.map((t) => {
                const active = activeThread?.listingId === t.listingId;
                return (
                  <button
                    key={t.listingId}
                    type="button"
                    onClick={() => onSelectThread(t.listingId)}
                    className={`w-full p-3 text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                      active ? 'bg-[#E6F7F6]' : 'hover:bg-[#F7F9FA]'
                    }`}
                  >
                    <img
                      src={t.listingImage}
                      alt={t.listingTitle}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#002F34] truncate">{t.sellerName}</p>
                      <p className="text-[11px] text-[#5C7A7D] truncate">{t.listingTitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Conversation */}
            {activeThread && (
              <div className="flex-1 flex flex-col min-w-0">
                <div className="px-4 py-3 bg-[#F7F9FA] border-b border-[#EBEEEF] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#002F34] truncate">
                      {activeThread.sellerName}
                    </p>
                    <p className="text-xs text-[#5C7A7D] truncate">
                      {activeThread.listingTitle} · {formatINR(activeThread.listingPrice)}
                    </p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F2F4F5]/50">
                  {activeThread.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'buyer' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] px-3.5 py-2 rounded-lg text-xs leading-relaxed ${
                          msg.sender === 'buyer'
                            ? 'bg-[#002F34] text-white'
                            : 'bg-white border border-[#D8DFE0] text-[#002F34]'
                        }`}
                      >
                        <p>{msg.text}</p>
                        <span
                          className={`block text-[10px] mt-1 ${
                            msg.sender === 'buyer' ? 'text-white/70' : 'text-[#5C7A7D]'
                          }`}
                        >
                          {msg.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSend}
                  className="p-3 border-t border-[#D8DFE0] bg-white flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 h-10 px-3 text-sm border border-[#D8DFE0] rounded bg-white text-[#002F34] focus:outline-none focus:border-[#002F34]"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="h-10 px-4 bg-[#002F34] hover:bg-[#00444B] text-white rounded flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
