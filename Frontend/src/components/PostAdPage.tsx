import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  Camera,
  Car,
  Building2,
  Smartphone,
  Briefcase,
  Bike,
  Tv,
  Truck,
  Armchair,
  Shirt,
  BookOpen,
  Dog,
  Wrench,
  Bus,
  ChevronRight,
  Sparkles,
  X,
} from 'lucide-react';
import { CategoryPageId, ListingItem } from '../types/marketplace';
import { CATEGORY_CONFIGS } from '../data/categories';
import { PRODUCT_IMAGES } from '../data/images';

interface PostAdPageProps {
  initialCategory?: CategoryPageId;
  selectedLocation: string;
  onCancel: () => void;
  onPublish: (item: ListingItem) => void;
}

interface PostCategoryNode {
  id: string;
  label: string;
  targetCategoryPage: CategoryPageId;
  icon: React.ReactNode;
  subcategories: string[];
}

const POST_CATEGORIES: PostCategoryNode[] = [
  {
    id: 'cars',
    label: 'Cars',
    targetCategoryPage: 'cars',
    icon: <Car className="w-5 h-5" />,
    subcategories: ['Cars', 'Hatchbacks & Sedans', 'SUVs & Crossovers'],
  },
  {
    id: 'properties',
    label: 'Properties',
    targetCategoryPage: 'rooms',
    icon: <Building2 className="w-5 h-5" />,
    subcategories: ['Apartments & Flats for Rent', 'PG & Hostels', 'Lands & Plots for Sale'],
  },
  {
    id: 'mobiles',
    label: 'Mobiles',
    targetCategoryPage: 'phones',
    icon: <Smartphone className="w-5 h-5" />,
    subcategories: ['Mobile Phones', 'Accessories', 'Tablets'],
  },
  {
    id: 'jobs',
    label: 'Jobs',
    targetCategoryPage: 'jobs',
    icon: <Briefcase className="w-5 h-5" />,
    subcategories: [
      'Delivery Partners & Drivers',
      'Banking & Finance',
      'Telecaller & BPO / Care',
      'Retail & Sales Executives',
      'Security & Guard Facility',
      'Work From Home / Remote',
    ],
  },
  {
    id: 'bikes',
    label: 'Bikes',
    targetCategoryPage: 'motorcycles',
    icon: <Bike className="w-5 h-5" />,
    subcategories: ['Motorcycles & Scooters', 'Superbikes & Premium', 'Bicycles'],
  },
  {
    id: 'electronics',
    label: 'Electronics & Appliances',
    targetCategoryPage: 'electronics',
    icon: <Tv className="w-5 h-5" />,
    subcategories: [
      'Fridges & Washing Machines',
      'Smart TVs & Streaming',
      'Smart Watches & Wearables',
      'Camera Drones & Quadcopters',
      'Audio & Party DJ Speakers',
    ],
  },
  {
    id: 'commercial',
    label: 'Commercial EV & Auto Rickshaws',
    targetCategoryPage: 'ev-autos',
    icon: <Truck className="w-5 h-5" />,
    subcategories: [
      'Passenger EV Auto (3+1 / 4+1)',
      'Battery E-Rickshaw / Toto',
      'Electric Cargo & E-Loader',
      'High Speed L5M Auto Rickshaw',
      'EV Spare Parts & Li-ion Batteries',
    ],
  },
  {
    id: 'rent-vehicle',
    label: 'Rent-Vehicle (Buses, Cars & Autos)',
    targetCategoryPage: 'rent-vehicle',
    icon: <Bus className="w-5 h-5" />,
    subcategories: ['Rent-BUSES', 'Rent-CARS', 'Rent-AUTOS'],
  },
  {
    id: 'furniture',
    label: 'Furniture',
    targetCategoryPage: 'furniture',
    icon: <Armchair className="w-5 h-5" />,
    subcategories: [
      'Beds & Wardrobes',
      'Sofa & Dining',
      'Office & Study Furniture',
      'Home Decor & Garden',
    ],
  },
  {
    id: 'fashion',
    label: 'Fashion',
    targetCategoryPage: 'fashion',
    icon: <Shirt className="w-5 h-5" />,
    subcategories: [
      "Men's Fashion & Shirts",
      "Women's Ethnic & Sarees",
      'Dresses & Western Wear',
      'Winter Wear & Jackets',
      'Footwear & Sneakers',
      'Designer & Bridal Wear',
    ],
  },
  {
    id: 'hobbies',
    label: 'Books, Sports & Hobbies',
    targetCategoryPage: 'hobbies',
    icon: <BookOpen className="w-5 h-5" />,
    subcategories: [
      'Books & Novels',
      'Gym & Fitness Equipment',
      'Musical Instruments',
      'Sports Gear & Cricket Kits',
      'Hobbies, Toys & Board Games',
    ],
  },
  {
    id: 'pets',
    label: 'Pets',
    targetCategoryPage: 'pets',
    icon: <Dog className="w-5 h-5" />,
    subcategories: [
      'Dogs & Puppies',
      'Cats & Kittens',
      'Fish & Aquariums',
      'Pet Food & Nutrition',
      'Pet Accessories & Cages',
      'Birds & Other Pets',
    ],
  },
  {
    id: 'services',
    label: 'Services',
    targetCategoryPage: 'jobs',
    icon: <Wrench className="w-5 h-5" />,
    subcategories: ['Electronics & Repair', 'Home Maintenance', 'Education & Classes'],
  },
];

const STATE_CITY_MAP: Record<string, Record<string, string[]>> = {
  Odisha: {
    Bhubaneshwar: ['Patia', 'Saheed Nagar', 'Nayapalli', 'Jaydev Vihar', 'Cuttack Road', 'Khandagiri'],
    Cuttack: ['Badambadi', 'College Square', 'CDA Sector 6', 'Buxi Bazar'],
  },
  'Uttar Pradesh': {
    'Kanpur Cantonment': ['Kidwai Nagar', 'Civil Lines', 'Shukla Ganj', 'Lal Bangla', 'Shyam Nagar', 'Jajmau'],
    Lucknow: ['Gomti Nagar', 'Hazratganj', 'Alambagh', 'Indira Nagar'],
  },
  Maharashtra: {
    Mumbai: ['Andheri West', 'Bandra', 'Powai', 'Dadar'],
    Pune: ['Kothrud', 'Hinjewadi', 'Viman Nagar', 'Baner'],
  },
  'West Bengal': {
    Kolkata: ['Salt Lake', 'Park Street', 'New Town', 'Ballygunge'],
  },
};

const FALLBACK_IMAGE_MAP: Record<CategoryPageId, string> = {
  cars: PRODUCT_IMAGES.carWhiteHatchback,
  motorcycles: PRODUCT_IMAGES.motoClassicCruiser,
  phones: PRODUCT_IMAGES.phoneFlagshipTitanium,
  furniture: PRODUCT_IMAGES.furnitureVelvetSofa,
  bicycles: PRODUCT_IMAGES.cycleMountainRoad,
  appliances: PRODUCT_IMAGES.applianceFridgeWasher,
  electronics: PRODUCT_IMAGES.electronicsDroneWatchTv,
  rooms: PRODUCT_IMAGES.realestateApartmentPlot,
  jobs: PRODUCT_IMAGES.jobOfficeWork,
  fashion: PRODUCT_IMAGES.fashionStreetwearSneakers,
  hobbies: PRODUCT_IMAGES.hobbyGuitarMusic,
  pets: PRODUCT_IMAGES.petGoldenPuppy,
  'ev-autos': PRODUCT_IMAGES.evPassengerAuto,
  'rent-vehicle': PRODUCT_IMAGES.rentSuvInnovaCrysta,
};

export const PostAdPage: React.FC<PostAdPageProps> = ({
  initialCategory = 'cars',
  selectedLocation,
  onCancel,
  onPublish,
}) => {
  const defaultNode =
    POST_CATEGORIES.find((c) => c.targetCategoryPage === initialCategory) || POST_CATEGORIES[0];

  const [step, setStep] = useState<1 | 2>(1);
  const [selectedMainId, setSelectedMainId] = useState<string>(defaultNode.id);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>(
    defaultNode.subcategories[0]
  );

  // Form details state
  const [brand, setBrand] = useState('');
  const [year, setYear] = useState('2022');
  const [fuel, setFuel] = useState('Petrol');
  const [transmission, setTransmission] = useState('Manual');
  const [kmDriven, setKmDriven] = useState('');
  const [owners, setOwners] = useState('1st');
  const [condition, setCondition] = useState('Like New / Mint');

  // Job-specific fields
  const [salaryPeriod, setSalaryPeriod] = useState('Monthly');
  const [jobType, setJobType] = useState('Full-Time');
  const [salaryTo, setSalaryTo] = useState('');

  // Fashion / Hobbies extra
  const [sizeOrType, setSizeOrType] = useState('');

  // Rent-Vehicle specific fields
  const [rentalDuration, setRentalDuration] = useState('Daily Rental');
  const [transmissionFuel, setTransmissionFuel] = useState('Diesel');
  const [verificationPermits, setVerificationPermits] = useState('Verified Fleet Operator');
  const [seatingCapacity, setSeatingCapacity] = useState('');

  // Title, Description & Price
  const [adTitle, setAdTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');

  // Photos (up to 20)
  const [photos, setPhotos] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Location & Seller Details
  const isKanpurDefault = selectedLocation.toLowerCase().includes('kanpur');
  const [locationTab, setLocationTab] = useState<'list' | 'current'>('list');
  const [stateName, setStateName] = useState(isKanpurDefault ? 'Uttar Pradesh' : 'Odisha');
  const [cityName, setCityName] = useState(
    isKanpurDefault ? 'Kanpur Cantonment' : 'Bhubaneshwar'
  );
  const [neighbourhood, setNeighbourhood] = useState('');
  const [sellerName, setSellerName] = useState('Yash');
  const [phoneNumber, setPhoneNumber] = useState('+919555436028');
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const activeMainNode =
    POST_CATEGORIES.find((c) => c.id === selectedMainId) || POST_CATEGORIES[0];

  const resolvedCategoryPage: CategoryPageId =
    selectedMainId === 'bikes' && selectedSubcategory === 'Bicycles'
      ? 'bicycles'
      : selectedMainId === 'electronics' && selectedSubcategory === 'Fridges & Washing Machines'
        ? 'appliances'
        : activeMainNode.targetCategoryPage;

  const categoryConfig = CATEGORY_CONFIGS[resolvedCategoryPage];

  const citiesForState = Object.keys(STATE_CITY_MAP[stateName] || {});
  const neighbourhoodsForCity = STATE_CITY_MAP[stateName]?.[cityName] || [
    'Patia',
    'Saheed Nagar',
    'Civil Lines',
  ];

  const handleStateChange = (nextState: string) => {
    setStateName(nextState);
    const nextCities = Object.keys(STATE_CITY_MAP[nextState] || {});
    setCityName(nextCities[0] || '');
    setNeighbourhood('');
  };

  const handleCityChange = (nextCity: string) => {
    setCityName(nextCity);
    setNeighbourhood('');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const remaining = 20 - photos.length;
    const picked = Array.from(files).slice(0, remaining);

    picked.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPhotos((prev) => (prev.length < 20 ? [...prev, reader.result as string] : prev));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleWriteForMe = () => {
    if (resolvedCategoryPage === 'cars') {
      const chosenBrand = brand || 'Maruti Suzuki';
      const chosenYear = year || '2022';
      const kms = kmDriven ? `${Number(kmDriven).toLocaleString('en-IN')} km` : '28,000 km';
      setAdTitle(
        `${chosenBrand} ${chosenYear} ${fuel} ${transmission} (${owners} Owner)`
      );
      setDescription(
        `Well-maintained ${chosenYear} ${chosenBrand} (${fuel}, ${transmission}) driven ${kms}. ${owners} owner vehicle with clean service record, smooth engine, chilled AC, and valid papers. Genuine buyers please message.`
      );
    } else if (resolvedCategoryPage === 'jobs') {
      setAdTitle(`${selectedSubcategory} - ${jobType} Opening in ${cityName}`);
      setDescription(
        `Hiring immediately for ${selectedSubcategory} (${jobType}) in ${cityName}. ${salaryPeriod} payout, zero registration fee, and instant joining for verified candidates.`
      );
    } else if (resolvedCategoryPage === 'fashion') {
      const chosenBrand = brand || 'Zara';
      setAdTitle(`${chosenBrand} ${selectedSubcategory} (${condition})`);
      setDescription(
        `Authentic ${chosenBrand} ${selectedSubcategory} in ${condition} condition. ${
          sizeOrType ? `Size: ${sizeOrType}. ` : ''
        }Clean, well-kept, and ready for pickup in ${cityName}.`
      );
    } else if (resolvedCategoryPage === 'hobbies') {
      const chosenBrand = brand || categoryConfig.brands[0]?.label || 'Premium';
      setAdTitle(`${chosenBrand} ${selectedSubcategory} - ${condition}`);
      setDescription(
        `Carefully used ${chosenBrand} ${selectedSubcategory} in ${condition} condition. Everything works cleanly with original accessories included.`
      );
    } else if (resolvedCategoryPage === 'pets') {
      const chosenBreed = brand || 'Golden Retriever';
      setAdTitle(`${chosenBreed} - ${selectedSubcategory} (${condition})`.slice(0, 70));
      setDescription(
        `Healthy, playful ${chosenBreed} (${selectedSubcategory}) in ${cityName}. Dewormed, vaccinated with vet health card, and raised in a clean home environment.`
      );
    } else if (resolvedCategoryPage === 'ev-autos') {
      const chosenBrand = brand || 'Mahindra Electric';
      const chosenYear = year || '2023';
      const kms = kmDriven ? `${Number(kmDriven).toLocaleString('en-IN')} km` : '12,000 km';
      setAdTitle(
        `${chosenBrand} ${selectedSubcategory} (${chosenYear}) - Permit Ready`.slice(0, 70)
      );
      setDescription(
        `Well-maintained ${chosenYear} ${chosenBrand} (${selectedSubcategory}) driven ${kms}. Strong battery backup, commercial permit ready with valid fitness & charger in ${cityName}.`
      );
    } else if (resolvedCategoryPage === 'rent-vehicle') {
      const defaultModelBySub =
        selectedSubcategory === 'Rent-BUSES'
          ? 'Force Urbania / Traveller'
          : selectedSubcategory === 'Rent-AUTOS'
            ? 'Bajaj Maxima / Compact Auto'
            : 'Toyota Innova Crysta / Hycross';
      const chosenModel = brand || defaultModelBySub;
      const chosenYear = year || '2024';
      const seatsText =
        seatingCapacity.trim() ||
        (selectedSubcategory === 'Rent-BUSES'
          ? '17-Seater AC'
          : selectedSubcategory === 'Rent-AUTOS'
            ? '3+1 Commercial'
            : '7-Seater SUV');
      setAdTitle(
        `${chosenModel} for Rent (${rentalDuration} · ${seatsText})`.slice(0, 70)
      );
      setDescription(
        `${chosenYear} ${chosenModel} (${transmissionFuel}, ${seatsText}) available for ${rentalDuration} in ${cityName}. ${verificationPermits}. Clean, sanitized, and ready for immediate booking.`
      );
    } else {
      const chosenBrand = brand || categoryConfig.brands[0]?.label || '';
      setAdTitle(
        `${chosenBrand ? chosenBrand + ' ' : ''}${selectedSubcategory} (${condition})`.slice(0, 70)
      );
      setDescription(
        `${selectedSubcategory} in ${condition} condition located in ${cityName}. Well maintained, genuine listing, direct inspection welcome.`
      );
    }
  };

  const isFormValid =
    adTitle.trim().length > 0 &&
    description.trim().length > 0 &&
    Number(price) > 0 &&
    neighbourhood.trim().length > 0 &&
    sellerName.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    if (!isFormValid) return;

    const numericPrice = Number(price);
    const chosenBrand = brand || categoryConfig.brands[0]?.value;
    const isJob = resolvedCategoryPage === 'jobs';
    const isRental = resolvedCategoryPage === 'rent-vehicle';

    const rentalFallbackImage =
      selectedSubcategory === 'Rent-BUSES'
        ? PRODUCT_IMAGES.rentTempoTraveller
        : selectedSubcategory === 'Rent-AUTOS'
          ? PRODUCT_IMAGES.rentCngPassengerAuto
          : PRODUCT_IMAGES.rentSuvInnovaCrysta;

    const newItem: ListingItem = {
      id: `post-${Date.now()}`,
      title: adTitle.trim(),
      price: numericPrice,
      priceSuffix: isRental ? (rentalDuration === 'Monthly / Lease' ? '/ mo' : '/ day') : undefined,
      salaryRangeText: isJob
        ? salaryTo && Number(salaryTo) > numericPrice
          ? `₹ ${numericPrice.toLocaleString('en-IN')} - ${Number(salaryTo).toLocaleString('en-IN')}`
          : `₹ ${numericPrice.toLocaleString('en-IN')}`
        : undefined,
      salaryPeriod: isJob ? salaryPeriod : undefined,
      jobType: isJob ? jobType : undefined,
      recruiterStatus: isJob ? 'Verified Recruiter' : undefined,
      rentalDuration: isRental ? rentalDuration : undefined,
      transmissionFuel: isRental ? transmissionFuel : undefined,
      verificationPermits: isRental ? verificationPermits : undefined,
      seatingCapacity: isRental ? seatingCapacity.trim() || undefined : undefined,
      categoryPage: resolvedCategoryPage,
      subCategory:
        selectedSubcategory === 'Cars' ? 'Hatchbacks & Sedans' : selectedSubcategory,
      brand: chosenBrand,
      year: Number(year) || 2024,
      fuelType: resolvedCategoryPage === 'cars' ? fuel : undefined,
      transmission: resolvedCategoryPage === 'cars' ? transmission : undefined,
      kmsDriven: kmDriven || undefined,
      owners: resolvedCategoryPage === 'cars' ? owners : undefined,
      size: resolvedCategoryPage === 'fashion' && sizeOrType ? sizeOrType : undefined,
      condition: isJob ? 'Urgent Hiring' : isRental ? 'Sanitized & Ready' : condition,
      specsLine:
        resolvedCategoryPage === 'cars'
          ? `${year || 2022} · ${kmDriven ? Number(kmDriven).toLocaleString('en-IN') + ' km' : '25,000 km'} · ${fuel}`
          : isJob
            ? `${jobType} · ${salaryPeriod} · Zero Registration Fee`
            : isRental
              ? `${year || 2024} · ${transmissionFuel} · ${rentalDuration}${seatingCapacity ? ' · ' + seatingCapacity : ''}`
              : `${chosenBrand ? chosenBrand + ' · ' : ''}${condition}`,
      location: `${neighbourhood.toUpperCase()}, ${cityName.toUpperCase()}`,
      area: neighbourhood,
      city: `${cityName}, ${stateName}`,
      dateLabel: 'JUST NOW',
      timestamp: Date.now(),
      verifiedUser: true,
      image: photos[0] || (isRental ? rentalFallbackImage : FALLBACK_IMAGE_MAP[resolvedCategoryPage]),
      description: description.trim(),
      sellerName: sellerName.trim(),
      sellerSince: isRental ? 'Verified Fleet Operator' : 'Member since 2026',
    };

    onPublish(newItem);
  };

  return (
    <main className="max-w-[920px] mx-auto px-4 py-6 pb-14">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={step === 2 ? () => setStep(1) : onCancel}
          className="flex items-center gap-2 text-sm font-bold text-[#002F34] hover:text-[#00A49F] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{step === 2 ? 'Back to Categories' : 'Back to Listings'}</span>
        </button>
        <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#002F34] tracking-wide">
          POST YOUR AD
        </h1>
        <span className="w-24" />
      </div>

      {/* STEP 1: CHOOSE A CATEGORY (Image 4 Pattern) */}
      {step === 1 && (
        <div className="bg-white border border-[#D8DFE0] rounded-[4px] overflow-hidden shadow-sm">
          <div className="px-5 py-3.5 border-b border-[#D8DFE0]">
            <h2 className="font-display text-sm font-extrabold text-[#002F34] tracking-wide uppercase">
              CHOOSE A CATEGORY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 min-h-[480px]">
            {/* Left Category List */}
            <div className="border-r border-[#D8DFE0] divide-y divide-[#EBEEEF]">
              {POST_CATEGORIES.map((cat) => {
                const active = selectedMainId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedMainId(cat.id);
                      setSelectedSubcategory(cat.subcategories[0]);
                    }}
                    className={`w-full px-4 py-3 flex items-center justify-between text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D8DFE0]/70 text-[#002F34] font-bold'
                        : 'bg-white text-[#5C7A7D] hover:bg-[#F7F9FA] hover:text-[#002F34]'
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm">
                      <span className="text-[#002F34]">{cat.icon}</span>
                      <span>{cat.label}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                );
              })}
            </div>

            {/* Right Subcategory Panel */}
            <div className="divide-y divide-[#EBEEEF] bg-white">
              {activeMainNode.subcategories.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => {
                    setSelectedSubcategory(sub);
                    setStep(2);
                  }}
                  className="w-full px-5 py-3.5 text-left text-sm text-[#33585C] hover:bg-[#E6F7F6] hover:text-[#002F34] hover:font-semibold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>{sub}</span>
                  <ChevronRight className="w-4 h-4 text-[#5C7A7D]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: FULL POST YOUR AD FORM (Images 5, 6, 7 Pattern) */}
      {step === 2 && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#D8DFE0] rounded-[4px] divide-y divide-[#D8DFE0] shadow-sm"
        >
          {/* SELECTED CATEGORY */}
          <div className="p-5 sm:p-6">
            <h2 className="font-display text-sm font-extrabold text-[#002F34] tracking-wide uppercase mb-3">
              SELECTED CATEGORY
            </h2>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-[#5C7A7D]">
                {activeMainNode.label} / {selectedSubcategory}
              </span>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="font-bold text-[#002F34] underline underline-offset-2 hover:text-[#3A77FF] cursor-pointer"
              >
                Change
              </button>
            </div>
          </div>

          {/* INCLUDE SOME DETAILS */}
          <div className="p-5 sm:p-6 space-y-5">
            <h2 className="font-display text-sm font-extrabold text-[#002F34] tracking-wide uppercase">
              INCLUDE SOME DETAILS
            </h2>

            {/* Category-Specific Structured Fields */}
            {resolvedCategoryPage === 'cars' ? (
              <div className="max-w-lg space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1">
                    Brand *
                  </label>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full h-11 px-3 text-sm border border-[#7F9799] rounded-[4px] bg-white text-[#002F34] focus:outline-none focus:border-[#002F34]"
                  >
                    <option value="">Select Brand</option>
                    {categoryConfig.brands.map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1">
                    Year *
                  </label>
                  <input
                    type="number"
                    min={1995}
                    max={2026}
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="2022"
                    className="w-full h-11 px-3 text-sm border border-[#7F9799] rounded-[4px] text-[#002F34] tabular-nums focus:outline-none focus:border-[#002F34]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1.5">
                    Fuel *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['CNG & Hybrids', 'Diesel', 'Electric', 'LPG', 'Petrol'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFuel(f)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-[4px] border transition-colors cursor-pointer ${
                          fuel === f
                            ? 'bg-[#C8F8F6] border-[#002F34] text-[#002F34] font-bold'
                            : 'bg-white border-[#D8DFE0] text-[#002F34] hover:border-[#002F34]'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1.5">
                    Transmission *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Automatic', 'Manual'].map((tr) => (
                      <button
                        key={tr}
                        type="button"
                        onClick={() => setTransmission(tr)}
                        className={`px-4 py-2 text-xs font-medium rounded-[4px] border transition-colors cursor-pointer ${
                          transmission === tr
                            ? 'bg-[#C8F8F6] border-[#002F34] text-[#002F34] font-bold'
                            : 'bg-white border-[#D8DFE0] text-[#002F34] hover:border-[#002F34]'
                        }`}
                      >
                        {tr}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1">
                    KM driven *
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={kmDriven}
                    onChange={(e) => setKmDriven(e.target.value.replace(/\D/g, ''))}
                    placeholder="e.g. 34000"
                    className="w-full h-11 px-3 text-sm border border-[#7F9799] rounded-[4px] text-[#002F34] tabular-nums focus:outline-none focus:border-[#002F34]"
                  />
                  <div className="text-right text-[11px] text-[#5C7A7D] mt-1">
                    {kmDriven.length} / 6
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1.5">
                    No. of Owners *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['1st', '2nd', '3rd', '4th', '4+'].map((own) => (
                      <button
                        key={own}
                        type="button"
                        onClick={() => setOwners(own)}
                        className={`px-4 py-2 text-xs font-medium rounded-[4px] border transition-colors cursor-pointer ${
                          owners === own
                            ? 'bg-[#C8F8F6] border-[#002F34] text-[#002F34] font-bold'
                            : 'bg-white border-[#D8DFE0] text-[#002F34] hover:border-[#002F34]'
                        }`}
                      >
                        {own}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : resolvedCategoryPage === 'jobs' ? (
              <div className="max-w-lg space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1.5">
                    Salary Period *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Monthly', 'Weekly', 'Daily', 'Per Hour'].map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => setSalaryPeriod(sp)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-[4px] border cursor-pointer ${
                          salaryPeriod === sp
                            ? 'bg-[#C8F8F6] border-[#002F34] text-[#002F34] font-bold'
                            : 'bg-white border-[#D8DFE0] text-[#002F34]'
                        }`}
                      >
                        {sp}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1.5">
                    Position Type *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Full-Time', 'Part-Time', 'Work From Home', 'Internship'].map((jt) => (
                      <button
                        key={jt}
                        type="button"
                        onClick={() => setJobType(jt)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-[4px] border cursor-pointer ${
                          jobType === jt
                            ? 'bg-[#C8F8F6] border-[#002F34] text-[#002F34] font-bold'
                            : 'bg-white border-[#D8DFE0] text-[#002F34]'
                        }`}
                      >
                        {jt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1">
                    Salary To (Optional Max ₹)
                  </label>
                  <input
                    type="number"
                    value={salaryTo}
                    onChange={(e) => setSalaryTo(e.target.value)}
                    placeholder="45000"
                    className="w-full h-11 px-3 text-sm border border-[#7F9799] rounded-[4px] text-[#002F34] tabular-nums focus:outline-none focus:border-[#002F34]"
                  />
                </div>
              </div>
            ) : resolvedCategoryPage === 'rent-vehicle' ? (
              <div className="max-w-lg space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1">
                    Fleet / Vehicle Model *
                  </label>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full h-11 px-3 text-sm border border-[#7F9799] rounded-[4px] bg-white text-[#002F34] focus:outline-none focus:border-[#002F34]"
                  >
                    <option value="">Select Model / Fleet Type</option>
                    {categoryConfig.brands.map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#002F34] mb-1">
                      Model Year *
                    </label>
                    <input
                      type="number"
                      min={2010}
                      max={2026}
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="2024"
                      className="w-full h-11 px-3 text-sm border border-[#7F9799] rounded-[4px] text-[#002F34] tabular-nums focus:outline-none focus:border-[#002F34]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#002F34] mb-1">
                      Seating / Payload Capacity
                    </label>
                    <input
                      type="text"
                      value={seatingCapacity}
                      onChange={(e) => setSeatingCapacity(e.target.value)}
                      placeholder={
                        selectedSubcategory === 'Rent-BUSES'
                          ? 'e.g. 17-Seater / 53-Seater'
                          : selectedSubcategory === 'Rent-AUTOS'
                            ? 'e.g. 3+1 Passenger / Cargo'
                            : 'e.g. 7-Seater SUV / 5-Seater'
                      }
                      className="w-full h-11 px-3 text-sm border border-[#7F9799] rounded-[4px] text-[#002F34] focus:outline-none focus:border-[#002F34]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1.5">
                    Rental Duration / Type *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Daily Rental', 'Self-Drive', 'With Driver', 'Monthly / Lease', 'Outstation & Tour'].map(
                      (dur) => (
                        <button
                          key={dur}
                          type="button"
                          onClick={() => setRentalDuration(dur)}
                          className={`px-3.5 py-2 text-xs font-medium rounded-[4px] border cursor-pointer ${
                            rentalDuration === dur
                              ? 'bg-[#C8F8F6] border-[#002F34] text-[#002F34] font-bold'
                              : 'bg-white border-[#D8DFE0] text-[#002F34]'
                          }`}
                        >
                          {dur}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1.5">
                    Transmission &amp; Fuel *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Diesel', 'Petrol', 'CNG/EV', 'Auto', 'Manual Transmission'].map((tf) => (
                      <button
                        key={tf}
                        type="button"
                        onClick={() => setTransmissionFuel(tf)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-[4px] border cursor-pointer ${
                          transmissionFuel === tf
                            ? 'bg-[#C8F8F6] border-[#002F34] text-[#002F34] font-bold'
                            : 'bg-white border-[#D8DFE0] text-[#002F34]'
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1.5">
                    Verification &amp; Permits *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Verified Fleet Operator',
                      'All India Tourist Permit (AITP)',
                      'Commercial Yellow Plate',
                      'Self-Drive Certified / Fastag OK',
                      'Sanitized & Fully Insured',
                    ].map((vp) => (
                      <button
                        key={vp}
                        type="button"
                        onClick={() => setVerificationPermits(vp)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-[4px] border cursor-pointer ${
                          verificationPermits === vp
                            ? 'bg-[#C8F8F6] border-[#002F34] text-[#002F34] font-bold'
                            : 'bg-white border-[#D8DFE0] text-[#002F34]'
                        }`}
                      >
                        {vp}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-lg space-y-4">
                {categoryConfig.brands.length > 0 && (
                  <div>
                    <label className="block text-xs font-medium text-[#002F34] mb-1">
                      Brand / Publisher
                    </label>
                    <select
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="w-full h-11 px-3 text-sm border border-[#7F9799] rounded-[4px] bg-white text-[#002F34] focus:outline-none focus:border-[#002F34]"
                    >
                      <option value="">Select Brand</option>
                      {categoryConfig.brands.map((b) => (
                        <option key={b.value} value={b.value}>
                          {b.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {resolvedCategoryPage === 'fashion' && (
                  <div>
                    <label className="block text-xs font-medium text-[#002F34] mb-1.5">
                      Size
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['XS / 28', 'S / 30', 'M / 32', 'L / 34', 'XL / 36', 'Free Size'].map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSizeOrType(sz)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-[4px] border cursor-pointer ${
                            sizeOrType === sz
                              ? 'bg-[#C8F8F6] border-[#002F34] text-[#002F34] font-bold'
                              : 'bg-white border-[#D8DFE0] text-[#002F34]'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1.5">
                    Condition *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Like New / Mint', 'Well Maintained', 'Brand New Sealed', 'Gently Used'].map(
                      (cond) => (
                        <button
                          key={cond}
                          type="button"
                          onClick={() => setCondition(cond)}
                          className={`px-3.5 py-2 text-xs font-medium rounded-[4px] border cursor-pointer ${
                            condition === cond
                              ? 'bg-[#C8F8F6] border-[#002F34] text-[#002F34] font-bold'
                              : 'bg-white border-[#D8DFE0] text-[#002F34]'
                          }`}
                        >
                          {cond}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Suggested Title & Description Box (Images 5 & 6 Pattern) */}
            <div className="max-w-lg rounded-lg bg-gradient-to-b from-[#F5F0FF] to-[#FAF8FF] border border-[#E9DDFB] p-4 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white text-[11px] font-bold text-[#6D28D9] shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Quickx Suggested</span>
                </span>
                <button
                  type="button"
                  onClick={handleWriteForMe}
                  className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F3E8FF] border border-[#D8B4FE] text-xs font-bold text-[#002F34] shadow-xs transition-colors cursor-pointer"
                >
                  Write for me
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#002F34] mb-1">
                  Ad title *
                </label>
                <input
                  type="text"
                  maxLength={70}
                  required
                  value={adTitle}
                  onChange={(e) => setAdTitle(e.target.value)}
                  placeholder="Enter a clear title for your listing"
                  className="w-full h-11 px-3 text-sm border border-[#7F9799] rounded-[4px] bg-white text-[#002F34] focus:outline-none focus:border-[#002F34]"
                />
                <div className="flex items-center justify-between text-[11px] text-[#5C7A7D] mt-1">
                  <span>Mention the key features of your item (e.g. brand, model, age, type)</span>
                  <span className="tabular-nums shrink-0 ml-2">{adTitle.length} / 70</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#002F34] mb-1">
                  Description *
                </label>
                <textarea
                  rows={4}
                  maxLength={4096}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe condition, features, accessories, or job requirements..."
                  className="w-full p-3 text-sm border border-[#7F9799] rounded-[4px] bg-white text-[#002F34] focus:outline-none focus:border-[#002F34]"
                />
                <div className="flex items-center justify-between text-[11px] text-[#5C7A7D] mt-1">
                  <span>Include condition, features and reason for selling</span>
                  <span className="tabular-nums shrink-0 ml-2">{description.length} / 4096</span>
                </div>
              </div>
            </div>
          </div>

          {/* SET A PRICE / RENTAL FARE */}
          <div className="p-5 sm:p-6">
            <h2 className="font-display text-sm font-extrabold text-[#002F34] tracking-wide uppercase mb-3">
              {resolvedCategoryPage === 'jobs'
                ? 'SET SALARY (MIN ₹)'
                : resolvedCategoryPage === 'rent-vehicle'
                  ? `SET RENTAL FARE (${rentalDuration === 'Monthly / Lease' ? '₹ PER MONTH' : '₹ PER DAY'})`
                  : 'SET A PRICE'}
            </h2>
            <div className="max-w-lg">
              <label className="block text-xs font-medium text-[#5C7A7D] mb-1">
                {resolvedCategoryPage === 'jobs'
                  ? 'Salary From*'
                  : resolvedCategoryPage === 'rent-vehicle'
                    ? `Rental Fare (${rentalDuration === 'Monthly / Lease' ? '/ mo' : '/ day'})*`
                    : 'Price*'}
              </label>
              <div className="flex items-center h-11 border border-[#7F9799] rounded-[4px] bg-white overflow-hidden focus-within:border-[#002F34]">
                <span className="px-3.5 text-sm text-[#5C7A7D] border-r border-[#D8DFE0]">₹</span>
                <input
                  type="number"
                  required
                  min={1}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full h-full px-3 text-sm font-semibold text-[#002F34] tabular-nums focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* UPLOAD UP TO 20 PHOTOS */}
          <div className="p-5 sm:p-6">
            <h2 className="font-display text-sm font-extrabold text-[#002F34] tracking-wide uppercase mb-3">
              UPLOAD UP TO 20 PHOTOS
            </h2>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              className="hidden"
            />
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 max-w-lg">
              {Array.from({ length: 20 }).map((_, idx) => {
                const photoUrl = photos[idx];
                const isAddSlot = idx === photos.length;
                if (photoUrl) {
                  return (
                    <div
                      key={idx}
                      className="relative aspect-square border-2 border-[#002F34] rounded-[2px] overflow-hidden bg-[#F2F4F5]"
                    >
                      <img
                        src={photoUrl}
                        alt={`Upload ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setPhotos((prev) => prev.filter((_, pIdx) => pIdx !== idx))
                        }
                        aria-label="Remove photo"
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  );
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`aspect-square rounded-[2px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                      isAddSlot
                        ? 'border-2 border-[#002F34] text-[#002F34] hover:bg-[#F7F9FA]'
                        : 'border border-[#B0BEC5] text-[#90A4AE] hover:border-[#002F34]'
                    }`}
                  >
                    <Camera className="w-6 h-6" />
                    {isAddSlot && <span className="text-[11px] font-semibold">Add Photo</span>}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#5C7A7D] mt-2">
              {photos.length} / 20 photos added (optional — defaults to category showcase photo if skipped)
            </p>
          </div>

          {/* CONFIRM YOUR LOCATION */}
          <div className="p-5 sm:p-6">
            <h2 className="font-display text-sm font-extrabold text-[#002F34] tracking-wide uppercase mb-3">
              CONFIRM YOUR LOCATION
            </h2>
            <div className="max-w-lg">
              <div className="grid grid-cols-2 border-b border-[#D8DFE0] mb-4">
                <button
                  type="button"
                  onClick={() => setLocationTab('list')}
                  className={`py-2.5 text-xs font-extrabold tracking-wide border-b-2 cursor-pointer ${
                    locationTab === 'list'
                      ? 'border-[#002F34] text-[#002F34]'
                      : 'border-transparent text-[#5C7A7D]'
                  }`}
                >
                  LIST
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLocationTab('current');
                    setStateName('Odisha');
                    setCityName('Bhubaneshwar');
                    setNeighbourhood('Patia');
                  }}
                  className={`py-2.5 text-xs font-extrabold tracking-wide border-b-2 cursor-pointer ${
                    locationTab === 'current'
                      ? 'border-[#002F34] text-[#002F34]'
                      : 'border-transparent text-[#5C7A7D]'
                  }`}
                >
                  CURRENT LOCATION
                </button>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1">State *</label>
                  <select
                    value={stateName}
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="w-full h-11 px-3 text-sm border border-[#7F9799] rounded-[4px] bg-white text-[#002F34] focus:outline-none focus:border-[#002F34]"
                  >
                    {Object.keys(STATE_CITY_MAP).map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1">City *</label>
                  <select
                    value={cityName}
                    onChange={(e) => handleCityChange(e.target.value)}
                    className="w-full h-11 px-3 text-sm border border-[#7F9799] rounded-[4px] bg-white text-[#002F34] focus:outline-none focus:border-[#002F34]"
                  >
                    {citiesForState.map((ct) => (
                      <option key={ct} value={ct}>
                        {ct}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#002F34] mb-1">
                    Neighbourhood *
                  </label>
                  <select
                    value={neighbourhood}
                    onChange={(e) => setNeighbourhood(e.target.value)}
                    className={`w-full h-11 px-3 text-sm border rounded-[4px] bg-white text-[#002F34] focus:outline-none ${
                      !neighbourhood && attemptedSubmit
                        ? 'border-[#EF4444]'
                        : 'border-[#7F9799] focus:border-[#002F34]'
                    }`}
                  >
                    <option value="">Select Neighbourhood</option>
                    {neighbourhoodsForCity.map((nb) => (
                      <option key={nb} value={nb}>
                        {nb}
                      </option>
                    ))}
                  </select>
                  {!neighbourhood && (
                    <p className="text-[11px] text-[#EF4444] mt-1">This field is mandatory</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* REVIEW YOUR DETAILS */}
          <div className="p-5 sm:p-6">
            <h2 className="font-display text-sm font-extrabold text-[#002F34] tracking-wide uppercase mb-4">
              REVIEW YOUR DETAILS
            </h2>
            <div className="max-w-lg space-y-5">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full bg-[#E91E63] text-white font-display font-extrabold text-2xl flex items-center justify-center shrink-0">
                  <span>{(sellerName.trim()[0] || 'Y').toUpperCase()}</span>
                  <span className="absolute bottom-0 inset-x-0 h-5 bg-black/45 rounded-b-full flex items-center justify-center">
                    <Camera className="w-3 h-3 text-white" />
                  </span>
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-medium text-[#002F34] mb-1">Name</label>
                  <input
                    type="text"
                    maxLength={30}
                    required
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#7F9799] rounded-[4px] text-[#002F34] focus:outline-none focus:border-[#002F34]"
                  />
                  <div className="text-right text-[11px] text-[#5C7A7D] mt-0.5 tabular-nums">
                    {sellerName.length} / 30
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <label className="text-xs font-medium text-[#002F34]">Your phone number</label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="text-sm font-semibold text-[#002F34] tabular-nums text-right bg-transparent border-b border-transparent focus:border-[#002F34] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* POST NOW FOOTER */}
          <div className="p-5 sm:p-6 bg-white">
            <button
              type="submit"
              className={`px-7 py-3 rounded-[4px] font-display font-bold text-sm transition-colors cursor-pointer ${
                isFormValid
                  ? 'bg-[#002F34] hover:bg-[#00444B] text-white'
                  : 'bg-[#D8DFE0] text-[#5C7A7D] hover:bg-[#CBD5E1]'
              }`}
            >
              Post now
            </button>
          </div>
        </form>
      )}
    </main>
  );
};
