import { PageId } from '../types/marketplace';
import { CATEGORY_CONFIGS } from '../data/categories';
import { extractCityName } from './format';

export const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  cars: '/cars',
  motorcycles: '/motorcycles',
  phones: '/phones',
  furniture: '/furniture',
  bicycles: '/bicycles',
  appliances: '/appliances',
  electronics: '/electronics',
  hobbies: '/hobbies',
  fashion: '/fashion',
  jobs: '/jobs',
  pets: '/pets',
  'ev-autos': '/ev-autos',
  'rent-vehicle': '/rent-vehicle',
  rooms: '/rooms',
  post: '/post',
  search: '/search',
};

const PATH_ALIASES: Record<string, PageId> = {
  '': 'home',
  home: 'home',
  cars: 'cars',
  motorcycles: 'motorcycles',
  bikes: 'motorcycles',
  phones: 'phones',
  mobiles: 'phones',
  'mobile-phones': 'phones',
  furniture: 'furniture',
  bicycles: 'bicycles',
  cycles: 'bicycles',
  appliances: 'appliances',
  'fridge-washing': 'appliances',
  electronics: 'electronics',
  hobbies: 'hobbies',
  'books-sports-hobbies': 'hobbies',
  fashion: 'fashion',
  jobs: 'jobs',
  pets: 'pets',
  'pets-and-animals': 'pets',
  'ev-autos': 'ev-autos',
  'auto-rickshaws': 'ev-autos',
  'e-rickshaws': 'ev-autos',
  'commercial-vehicles': 'ev-autos',
  'rent-vehicle': 'rent-vehicle',
  'rent-vehicles': 'rent-vehicle',
  'vehicle-rental': 'rent-vehicle',
  rentals: 'rent-vehicle',
  rooms: 'rooms',
  properties: 'rooms',
  post: 'post',
  sell: 'post',
  search: 'search',
};

export function getPageUrl(page: PageId, searchQuery?: string): string {
  const basePath = PAGE_PATHS[page] || '/';
  if (page === 'search' && searchQuery && searchQuery.trim().length > 0) {
    return `${basePath}?q=${encodeURIComponent(searchQuery.trim())}`;
  }
  return basePath;
}

export function parseLocationToRoute(
  pathname: string,
  search: string
): { page: PageId; query: string } {
  const cleanSegment = pathname
    .toLowerCase()
    .replace(/^\/+|\/+$/g, '')
    .split('/')[0];

  const page = PATH_ALIASES[cleanSegment] || 'home';
  const params = new URLSearchParams(search);
  const query = params.get('q') || '';

  return { page, query };
}

export function getPageDocumentTitle(
  page: PageId,
  selectedLocation: string,
  searchQuery?: string
): string {
  const city = extractCityName(selectedLocation);
  if (page === 'home') {
    return 'Quickx India Classifieds — Buy & Sell Cars, Mobiles, Furniture, Bikes & More';
  }
  if (page === 'post') {
    return 'Post Your Ad Free — Quickx India Classifieds';
  }
  if (page === 'search') {
    const q = searchQuery?.trim();
    return q
      ? `Search "${q}" in ${city} — Quickx India`
      : `Search Classifieds in ${city} — Quickx India`;
  }
  const cfg = CATEGORY_CONFIGS[page];
  return `${cfg.navLabel} in ${city} — Quickx India`;
}
