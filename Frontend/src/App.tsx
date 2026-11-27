/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { CategoryPageId, ChatThread, ListingItem, PageId } from './types/marketplace';
import { INITIAL_LISTINGS } from './data/listings';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { CategoryPage } from './components/CategoryPage';
import { SearchResultsPage } from './components/SearchResultsPage';
import { PostAdPage } from './components/PostAdPage';
import { Footer } from './components/Footer';
import {
  ChatDrawer,
  ListingDetailModal,
  WishlistDrawer,
} from './components/Modals';
import {
  getPageDocumentTitle,
  getPageUrl,
  parseLocationToRoute,
} from './utils/routing';
import { isBackendEnabled, quickxApi } from './services/quickxApi';

export default function App() {
  const initialRoute = parseLocationToRoute(window.location.pathname, window.location.search);

  const [activePage, setActivePage] = useState<PageId>(initialRoute.page);
  const [selectedLocation, setSelectedLocation] = useState('Bhubaneshwar, Odisha');
  const [searchQuery, setSearchQuery] = useState(initialRoute.query);
  const [listings, setListings] = useState<ListingItem[]>(INITIAL_LISTINGS);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['car-1', 'phone-1']);

  const [selectedListing, setSelectedListing] = useState<ListingItem | null>(null);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [lastCategoryPage, setLastCategoryPage] = useState<CategoryPageId>(
    initialRoute.page !== 'home' && initialRoute.page !== 'search' && initialRoute.page !== 'post'
      ? initialRoute.page
      : 'cars'
  );
  const [previousPage, setPreviousPage] = useState<PageId>('home');

  const [chatThreads, setChatThreads] = useState<ChatThread[]>([
    {
      listingId: 'car-1',
      listingTitle: INITIAL_LISTINGS[0].title,
      listingPrice: INITIAL_LISTINGS[0].price,
      listingImage: INITIAL_LISTINGS[0].image,
      sellerName: INITIAL_LISTINGS[0].sellerName,
      messages: [
        {
          id: 'm1',
          sender: 'seller',
          text: 'Hello! The Maruti Swift VXi is available for inspection in Saheed Nagar today.',
          time: '10:05 AM',
        },
      ],
    },
  ]);
  const [activeThreadId, setActiveThreadId] = useState<string | null>('car-1');

  const syncUrl = useCallback((page: PageId, q?: string) => {
    const targetUrl = getPageUrl(page, q);
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseLocationToRoute(window.location.pathname, window.location.search);
      setActivePage(next.page);
      setSearchQuery(next.query);
      if (next.page !== 'home' && next.page !== 'search' && next.page !== 'post') {
        setLastCategoryPage(next.page);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = getPageDocumentTitle(activePage, selectedLocation, searchQuery);
  }, [activePage, selectedLocation, searchQuery]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  useEffect(() => {
    if (!isBackendEnabled()) return;

    let cancelled = false;
    (async () => {
      try {
        const [listingsRes, wishlistRes, chatsRes] = await Promise.all([
          quickxApi.getListings({ pageSize: 100 }),
          quickxApi.getWishlist(),
          quickxApi.getChatThreads(),
        ]);
        if (cancelled) return;
        if (listingsRes.items.length > 0) {
          setListings(listingsRes.items);
        }
        setWishlistIds(wishlistRes.listingIds);
        if (chatsRes.length > 0) {
          setChatThreads(chatsRes);
          setActiveThreadId(chatsRes[0].listingId);
        }
      } catch (err) {
        console.warn('Quickx .NET backend unreachable; continuing with local state:', err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleNavigate = (page: PageId) => {
    if (page !== 'home' && page !== 'search' && page !== 'post') {
      setLastCategoryPage(page);
    }
    if (page !== 'post') {
      setPreviousPage(page);
    }
    setActivePage(page);
    syncUrl(page, page === 'search' ? searchQuery : undefined);
  };

  const handleOpenSellPage = () => {
    if (activePage !== 'post') {
      setPreviousPage(activePage);
    }
    setActivePage('post');
    syncUrl('post');
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
  };

  const handleSearchSubmit = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) {
      if (activePage === 'search') {
        handleNavigate('home');
      }
      return;
    }
    if (activePage === 'home' || activePage === 'search' || activePage === 'post') {
      setActivePage('search');
      syncUrl('search', trimmed);
    }
  };

  const handleQuickSearchFromFooter = (term: string, targetPage?: PageId) => {
    setSearchQuery(term);
    if (targetPage && targetPage !== 'home') {
      handleNavigate(targetPage);
    } else {
      setActivePage('search');
      syncUrl('search', term);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (isBackendEnabled()) {
      quickxApi
        .toggleWishlist(id)
        .then((res) => setWishlistIds(res.listingIds))
        .catch(() => {
          /* Optimistic state already updated */
        });
    }
  };

  const handleStartChat = (listing: ListingItem, initialMessage?: string) => {
    setSelectedListing(null);
    setChatThreads((prev) => {
      const exists = prev.find((t) => t.listingId === listing.id);
      const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      if (exists) {
        if (!initialMessage) return prev;
        return prev.map((t) =>
          t.listingId === listing.id
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    id: `m-${Date.now()}`,
                    sender: 'buyer',
                    text: initialMessage,
                    time: nowLabel,
                  },
                ],
              }
            : t
        );
      }

      const newThread: ChatThread = {
        listingId: listing.id,
        listingTitle: listing.title,
        listingPrice: listing.price,
        listingImage: listing.image,
        sellerName: listing.sellerName,
        messages: initialMessage
          ? [
              {
                id: `m-${Date.now()}`,
                sender: 'buyer',
                text: initialMessage,
                time: nowLabel,
              },
              {
                id: `m-${Date.now() + 1}`,
                sender: 'seller',
                text: `Thanks for reaching out! "${listing.title}" is available in ${listing.area}. When would you like to check it?`,
                time: nowLabel,
              },
            ]
          : [],
      };
      return [newThread, ...prev];
    });
    setActiveThreadId(listing.id);
    setChatOpen(true);

    if (isBackendEnabled()) {
      quickxApi
        .startChat(listing.id, initialMessage)
        .then((thread) => {
          setChatThreads((prev) => {
            const exists = prev.some((t) => t.listingId === thread.listingId);
            return exists
              ? prev.map((t) => (t.listingId === thread.listingId ? thread : t))
              : [thread, ...prev];
          });
        })
        .catch(() => {
          /* Keep optimistic local thread */
        });
    }
  };

  const handleSendChatMessage = (listingId: string, text: string) => {
    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatThreads((prev) =>
      prev.map((t) =>
        t.listingId === listingId
          ? {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: `m-${Date.now()}`,
                  sender: 'buyer',
                  text,
                  time: nowLabel,
                },
              ],
            }
          : t
      )
    );

    if (isBackendEnabled()) {
      quickxApi
        .sendChatMessage(listingId, text)
        .then((thread) => {
          setChatThreads((prev) =>
            prev.map((t) => (t.listingId === thread.listingId ? thread : t))
          );
        })
        .catch(() => {
          /* Keep optimistic local message */
        });
    }
  };

  const handlePublishAd = (newItem: ListingItem) => {
    setListings((prev) => [newItem, ...prev]);
    setSearchQuery('');
    handleNavigate(newItem.categoryPage);

    if (isBackendEnabled()) {
      const [cityName, stateName = 'Odisha'] = newItem.city.split(',').map((s) => s.trim());
      quickxApi
        .createListing({
          categoryPage: newItem.categoryPage,
          subCategory: newItem.subCategory,
          title: newItem.title,
          description: newItem.description,
          price: newItem.price,
          salaryPeriod: newItem.salaryPeriod,
          jobType: newItem.jobType,
          brand: newItem.brand,
          year: newItem.year,
          fuelType: newItem.fuelType,
          transmission: newItem.transmission,
          kmsDriven: newItem.kmsDriven,
          owners: newItem.owners,
          condition: newItem.condition,
          size: newItem.size,
          rentalDuration: newItem.rentalDuration,
          transmissionFuel: newItem.transmissionFuel,
          verificationPermits: newItem.verificationPermits,
          seatingCapacity: newItem.seatingCapacity,
          vehicleType: newItem.vehicleType,
          batteryType: newItem.batteryType,
          petType: newItem.petType,
          petAgeGroup: newItem.petAgeGroup,
          petHealth: newItem.petHealth,
          stateName,
          cityName: cityName || 'Bhubaneshwar',
          neighbourhood: newItem.area,
          sellerName: newItem.sellerName,
          photos: newItem.photos || (newItem.image ? [newItem.image] : []),
        })
        .then((saved) => {
          setListings((prev) => prev.map((item) => (item.id === newItem.id ? saved : item)));
        })
        .catch(() => {
          /* Keep optimistic local listing */
        });
    }
  };

  const handleBookRental = async (payload: {
    listing: ListingItem;
    customerName: string;
    customerPhone: string;
    rentalMode: string;
    pickupDate: string;
    days: number;
  }): Promise<string> => {
    const fallbackRef = `RB-${Date.now().toString().slice(-6)}`;
    if (!isBackendEnabled()) {
      return fallbackRef;
    }
    try {
      const saved = await quickxApi.createRentalBooking({
        listingId: payload.listing.id,
        customerName: payload.customerName,
        customerPhone: payload.customerPhone,
        rentalMode: payload.rentalMode,
        pickupDate: payload.pickupDate,
        days: payload.days,
        pickupLocation: payload.listing.location,
      });
      return saved.id;
    } catch {
      return fallbackRef;
    }
  };

  const wishlistedItems = listings.filter((item) => wishlistIds.includes(item.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F4F5] text-[#002F34]">
      {/* Single Unified Header Across All Pages */}
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        allListings={listings}
        onSelectListing={setSelectedListing}
        wishlistCount={wishlistIds.length}
        onOpenWishlist={() => setWishlistOpen(true)}
        unreadChatCount={chatThreads.length}
        onOpenChats={() => setChatOpen(true)}
        onOpenSellPage={handleOpenSellPage}
      />

      {/* Page Body */}
      <div className="flex-1">
        {activePage === 'home' && (
          <HomePage
            listings={listings}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectListing={setSelectedListing}
            onNavigate={handleNavigate}
            onOpenSellPage={handleOpenSellPage}
          />
        )}

        {activePage === 'search' && (
          <SearchResultsPage
            searchQuery={searchQuery}
            listings={listings}
            onNavigate={handleNavigate}
            onClearSearch={() => setSearchQuery('')}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectListing={setSelectedListing}
            onOpenSellPage={handleOpenSellPage}
          />
        )}

        {activePage === 'post' && (
          <PostAdPage
            initialCategory={lastCategoryPage}
            selectedLocation={selectedLocation}
            onCancel={() => handleNavigate(previousPage)}
            onPublish={handlePublishAd}
          />
        )}

        {activePage !== 'home' && activePage !== 'search' && activePage !== 'post' && (
          <CategoryPage
            categoryId={activePage}
            listings={listings}
            selectedLocation={selectedLocation}
            searchQuery={searchQuery}
            onNavigate={handleNavigate}
            onClearSearch={() => setSearchQuery('')}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectListing={setSelectedListing}
            onOpenSellPage={handleOpenSellPage}
          />
        )}
      </div>

      {/* Page-Aware Footer */}
      <Footer
        activePage={activePage}
        selectedLocation={selectedLocation}
        onNavigate={handleNavigate}
        onLocationChange={setSelectedLocation}
        onQuickSearch={handleQuickSearchFromFooter}
      />

      {/* Modals & Drawers */}
      <ListingDetailModal
        listing={selectedListing}
        isWishlisted={selectedListing ? wishlistIds.includes(selectedListing.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onClose={() => setSelectedListing(null)}
        onStartChat={handleStartChat}
        onBookRental={handleBookRental}
      />

      <WishlistDrawer
        open={wishlistOpen}
        items={wishlistedItems}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onSelect={setSelectedListing}
      />

      <ChatDrawer
        open={chatOpen}
        threads={chatThreads}
        activeThreadId={activeThreadId}
        onSelectThread={setActiveThreadId}
        onSendMessage={handleSendChatMessage}
        onClose={() => setChatOpen(false)}
      />
    </div>
  );
}
