export type CategoryPageId =
  | 'cars'
  | 'motorcycles'
  | 'phones'
  | 'furniture'
  | 'bicycles'
  | 'appliances'
  | 'electronics'
  | 'rooms'
  | 'jobs'
  | 'fashion'
  | 'hobbies'
  | 'pets'
  | 'ev-autos'
  | 'rent-vehicle';

export type PageId = 'home' | 'search' | 'post' | CategoryPageId;

export type SortOption = 'date_desc' | 'price_asc' | 'price_desc';

export interface ListingItem {
  id: string;
  title: string;
  price: number;
  priceSuffix?: string;
  salaryRangeText?: string;
  salaryPeriod?: string;
  jobType?: string;
  recruiterStatus?: string;
  genderFit?: string;
  size?: string;
  popularInterest?: string;
  itemType?: string;
  owners?: string;
  petType?: string;
  petAgeGroup?: string;
  petHealth?: string;
  vehicleType?: string;
  batteryType?: string;
  verificationPermits?: string;
  rentalDuration?: string;
  transmissionFuel?: string;
  seatingCapacity?: string;
  badgePrimary?: string;
  badgeSecondary?: string;
  rentalTag?: string;
  monthlyRate?: number;
  categoryPage: CategoryPageId;
  subCategory: string;
  brand?: string;
  year?: number;
  fuelType?: string;
  transmission?: string;
  storage?: string;
  condition: string;
  material?: string;
  furnitureType?: string;
  engineCC?: string;
  driveType?: string;
  kmsDriven?: string;
  cycleType?: string;
  wheelSize?: string;
  applianceType?: string;
  capacity?: string;
  energyRating?: string;
  deviceType?: string;
  connectivity?: string;
  specsLine?: string;
  location: string;
  area: string;
  city: string;
  dateLabel: string;
  timestamp: number;
  featured?: boolean;
  verifiedUser?: boolean;
  elite?: boolean;
  showCallIcon?: boolean;
  image: string;
  photos?: string[];
  description: string;
  sellerName: string;
  sellerSince: string;
  homeSection?: 'electronics' | 'vehicles' | 'furniture' | 'rooms';
}

export interface RentalBooking {
  id: string;
  listingId: string;
  listingTitle: string;
  subCategory: string;
  customerName: string;
  customerPhone: string;
  rentalMode: string;
  pickupDate: string;
  days: number;
  dailyRate: number;
  estimatedTotal: number;
  pickupLocation: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';
  createdAtUtc: string;
}

export interface FilterGroupOption {
  label: string;
  value: string;
  count?: number;
}

export interface CategoryFilterGroup {
  id: string;
  title: string;
  type: 'checkbox' | 'pill-toggle' | 'radio';
  options: FilterGroupOption[];
}

export interface SubCategoryNode {
  label: string;
  value: string;
  count?: number;
  description?: string;
}

export interface BreadcrumbItem {
  label: string;
  pageId?: PageId;
}

export interface CategoryConfig {
  id: CategoryPageId;
  navLabel: string;
  breadcrumb: BreadcrumbItem[];
  h1Title: string;
  description: string;
  adsCountLabel: string;
  searchPlaceholder: string;
  parentCategoryLabel?: string;
  subCategoryHeading: string;
  subCategories: SubCategoryNode[];
  budgetSectionTitle?: string;
  budgetMinDefault: number;
  budgetMaxDefault: number;
  budgetHistogram: number[];
  brandSectionTitle?: string;
  brands: FilterGroupOption[];
  extraFilterGroups: CategoryFilterGroup[];
  promoTitle: string;
  promoSubtitle: string;
  promoCta: string;
  popularSearchesHeading: string;
  popularSearches: string[];
  footerAboutLabel: string;
}

export interface FilterState {
  subCategory: string;
  area: string;
  minBudget: string;
  maxBudget: string;
  brands: string[];
  minYear: string;
  maxYear: string;
  selectedGroups: Record<string, string[]>;
}

export interface ChatMessage {
  id: string;
  sender: 'buyer' | 'seller';
  text: string;
  time: string;
}

export interface ChatThread {
  listingId: string;
  listingTitle: string;
  listingPrice: number;
  listingImage: string;
  sellerName: string;
  messages: ChatMessage[];
}
