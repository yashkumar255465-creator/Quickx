using Quickx.Api.DTOs;

namespace Quickx.Api.Data;

public static class CategoryCatalog
{
    public static readonly List<string> AvailableLocations = new()
    {
        "Bhubaneshwar, Odisha",
        "Kanpur, Uttar Pradesh",
        "Cuttack, Odisha",
        "Kolkata, West Bengal",
        "Hyderabad, Telangana",
        "Mumbai, Maharashtra",
        "Bengaluru, Karnataka",
        "Delhi NCR",
        "Chennai, Tamil Nadu",
        "Pune, Maharashtra"
    };

    public static readonly List<AreaItemDto> BhubaneshwarAreas = new()
    {
        new() { Label = "Patia", Count = 412 },
        new() { Label = "Saheed Nagar", Count = 218 },
        new() { Label = "Nayapalli", Count = 174 },
        new() { Label = "Jaydev Vihar", Count = 132 },
        new() { Label = "Cuttack Road", Count = 98 },
        new() { Label = "Khandagiri", Count = 84 }
    };

    public static readonly List<AreaItemDto> KanpurAreas = new()
    {
        new() { Label = "Kidwai Nagar", Count = 64 },
        new() { Label = "Civil Lines", Count = 52 },
        new() { Label = "Shukla Ganj", Count = 38 },
        new() { Label = "Lal Bangla", Count = 29 },
        new() { Label = "Shyam Nagar", Count = 22 },
        new() { Label = "Jajmau", Count = 14 }
    };

    public static readonly Dictionary<string, Dictionary<string, List<string>>> StateCityMap = new()
    {
        ["Odisha"] = new()
        {
            ["Bhubaneshwar"] = new() { "Patia", "Saheed Nagar", "Nayapalli", "Jaydev Vihar", "Cuttack Road", "Khandagiri" },
            ["Cuttack"] = new() { "Badambadi", "College Square", "CDA Sector 6", "Buxi Bazar" }
        },
        ["Uttar Pradesh"] = new()
        {
            ["Kanpur Cantonment"] = new() { "Kidwai Nagar", "Civil Lines", "Shukla Ganj", "Lal Bangla", "Shyam Nagar", "Jajmau" },
            ["Lucknow"] = new() { "Gomti Nagar", "Hazratganj", "Alambagh", "Indira Nagar" }
        },
        ["Maharashtra"] = new()
        {
            ["Mumbai"] = new() { "Andheri West", "Bandra", "Powai", "Dadar" },
            ["Pune"] = new() { "Kothrud", "Hinjewadi", "Viman Nagar", "Baner" }
        },
        ["West Bengal"] = new()
        {
            ["Kolkata"] = new() { "Salt Lake", "Park Street", "New Town", "Ballygunge" }
        }
    };

    public static readonly Dictionary<string, CategoryConfigDto> Categories = new()
    {
        ["cars"] = new CategoryConfigDto
        {
            Id = "cars",
            NavLabel = "Cars",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Vehicles", PageId = "cars" },
                new() { Label = "Cars in Odisha", PageId = "cars" },
                new() { Label = "Used Cars in Bhubaneshwar" }
            },
            H1Title = "1,240 Used Cars in {city} - Buy Second Hand Cars",
            Description = "Looking for a reliable second-hand car in {city}? Browse hatchbacks, sedans, and SUVs with verified service history and RC transfer support.",
            AdsCountLabel = "1,240 Cars ads near {city}",
            SearchPlaceholder = "Search Cars, Brands, Models (Maruti, Hyundai, Honda)...",
            ParentCategoryLabel = "Vehicles",
            SubCategoryHeading = "Cars",
            SubCategories = new()
            {
                new() { Label = "All Cars", Value = "all", Count = 1240 },
                new() { Label = "Hatchbacks & Sedans", Value = "Hatchbacks & Sedans", Count = 685 },
                new() { Label = "SUVs & Crossovers", Value = "SUVs & Crossovers", Count = 410 },
                new() { Label = "Commercial Vehicles", Value = "Commercial Vehicles", Count = 145 }
            },
            BudgetMinDefault = 150000,
            BudgetMaxDefault = 3000000,
            BudgetHistogram = new() { 18, 34, 58, 86, 95, 74, 48, 32, 22 },
            Brands = new()
            {
                new() { Label = "Maruti Suzuki", Value = "Maruti Suzuki", Count = 418 },
                new() { Label = "Hyundai", Value = "Hyundai", Count = 290 },
                new() { Label = "Mahindra", Value = "Mahindra", Count = 156 },
                new() { Label = "Tata", Value = "Tata", Count = 142 },
                new() { Label = "Honda", Value = "Honda", Count = 108 },
                new() { Label = "Toyota", Value = "Toyota", Count = 76 }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "fuelType",
                    Title = "FUEL TYPE",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Petrol", Value = "Petrol", Count = 734 },
                        new() { Label = "Diesel", Value = "Diesel", Count = 389 },
                        new() { Label = "CNG & Hybrids", Value = "CNG & Hybrids", Count = 85 },
                        new() { Label = "Electric", Value = "Electric", Count = 32 }
                    }
                },
                new()
                {
                    Id = "transmission",
                    Title = "TRANSMISSION",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Manual", Value = "Manual", Count = 920 },
                        new() { Label = "Automatic", Value = "Automatic", Count = 320 }
                    }
                }
            },
            PromoTitle = "Buyers are waiting...",
            PromoSubtitle = "List your car today at zero commission and connect with verified local buyers",
            PromoCta = "SELL CAR FREE",
            PopularSearchesHeading = "POPULAR CAR SEARCHES IN {CITY}",
            PopularSearches = new() { "Maruti Swift Used", "Hyundai Creta Diesel", "Tata Nexon EV", "Honda City Petrol" },
            FooterAboutLabel = "About Quickx Cars"
        },
        ["motorcycles"] = new CategoryConfigDto
        {
            Id = "motorcycles",
            NavLabel = "Motorcycles",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Vehicles", PageId = "cars" },
                new() { Label = "Motorcycles & Scooters in Bhubaneshwar" }
            },
            H1Title = "860 Used Motorcycles & Scooters in {city} - Buy Second Hand Two Wheelers",
            Description = "Browse commuter bikes, Royal Enfield cruisers, sports motorcycles, and gearless scooters in {city}.",
            AdsCountLabel = "860 Bike ads near {city}",
            SearchPlaceholder = "Search Royal Enfield, Yamaha, Honda Activa, Bajaj Pulsar...",
            ParentCategoryLabel = "Bikes",
            SubCategoryHeading = "Motorcycles & Scooters",
            SubCategories = new()
            {
                new() { Label = "All Two Wheelers", Value = "all", Count = 860 },
                new() { Label = "Motorcycles & Scooters", Value = "Motorcycles & Scooters", Count = 710 },
                new() { Label = "Superbikes & Premium", Value = "Superbikes & Premium", Count = 150 }
            },
            BudgetMinDefault = 20000,
            BudgetMaxDefault = 350000,
            BudgetHistogram = new() { 25, 50, 82, 92, 68, 44, 28, 18, 12 },
            Brands = new()
            {
                new() { Label = "Royal Enfield", Value = "Royal Enfield", Count = 240 },
                new() { Label = "Honda", Value = "Honda", Count = 195 },
                new() { Label = "Yamaha", Value = "Yamaha", Count = 148 },
                new() { Label = "Bajaj", Value = "Bajaj", Count = 132 },
                new() { Label = "TVS", Value = "TVS", Count = 95 },
                new() { Label = "KTM", Value = "KTM", Count = 50 }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "engineCC",
                    Title = "ENGINE CAPACITY",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "100cc - 125cc", Value = "100cc - 125cc" },
                        new() { Label = "150cc - 200cc", Value = "150cc - 200cc" },
                        new() { Label = "350cc & Above", Value = "350cc & Above" }
                    }
                }
            },
            PromoTitle = "Buyers are waiting...",
            PromoSubtitle = "Sell your bike or scooter quickly to verified riders in {city}",
            PromoCta = "SELL BIKE FREE",
            PopularSearchesHeading = "POPULAR BIKE SEARCHES IN {CITY}",
            PopularSearches = new() { "Royal Enfield Classic 350", "Yamaha MT-15", "Honda Activa 6G", "KTM Duke 200" },
            FooterAboutLabel = "About Quickx Bikes"
        },
        ["phones"] = new CategoryConfigDto
        {
            Id = "phones",
            NavLabel = "Mobile Phones",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Mobiles", PageId = "phones" },
                new() { Label = "Mobile Phones in Bhubaneshwar" }
            },
            H1Title = "775 Used Mobile Phones in {city} - Buy Second Hand Mobiles",
            Description = "Looking for a reliable second-hand mobile phone in {city}? Browse iPhone, Samsung Galaxy, OnePlus, and accessories with bill and box.",
            AdsCountLabel = "775 Mobile Phones ads near {city}",
            SearchPlaceholder = "Search 'Mobile Phones' or brands (Apple, Samsung, OnePlus)...",
            ParentCategoryLabel = "Mobiles",
            SubCategoryHeading = "Mobile Phones",
            SubCategories = new()
            {
                new() { Label = "All Mobiles", Value = "all", Count = 775 },
                new() { Label = "Mobile Phones", Value = "Mobile Phones", Count = 580 },
                new() { Label = "Accessories", Value = "Accessories", Count = 115 },
                new() { Label = "Tablets", Value = "Tablets", Count = 80 }
            },
            BudgetMinDefault = 3000,
            BudgetMaxDefault = 150000,
            BudgetHistogram = new() { 20, 48, 74, 92, 78, 56, 40, 26, 18 },
            Brands = new()
            {
                new() { Label = "Apple", Value = "Apple", Count = 280 },
                new() { Label = "Samsung", Value = "Samsung", Count = 212 },
                new() { Label = "OnePlus", Value = "OnePlus", Count = 118 },
                new() { Label = "Google Pixel", Value = "Google Pixel", Count = 52 },
                new() { Label = "Vivo", Value = "Vivo", Count = 64 },
                new() { Label = "Realme", Value = "Realme", Count = 49 }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "storage",
                    Title = "STORAGE",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "64 GB", Value = "64 GB" },
                        new() { Label = "128 GB", Value = "128 GB" },
                        new() { Label = "256 GB", Value = "256 GB" },
                        new() { Label = "512 GB", Value = "512 GB" }
                    }
                },
                new()
                {
                    Id = "condition",
                    Title = "CONDITION",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Like New / Flawless", Value = "Like New / Flawless" },
                        new() { Label = "Good / Minor Scratches", Value = "Good / Minor Scratches" },
                        new() { Label = "Fair / Signs of Use", Value = "Fair / Signs of Use" }
                    }
                }
            },
            PromoTitle = "Buyers are waiting...",
            PromoSubtitle = "List your smartphone today at no cost, your next buyer is just a click away",
            PromoCta = "SELL PHONE FREE",
            PopularSearchesHeading = "POPULAR MOBILE PHONE SEARCHES IN {CITY}",
            PopularSearches = new() { "Used iPhone 15 Pro", "Samsung S24 Ultra", "Second Hand OnePlus 12", "5G Phones Under 15000" },
            FooterAboutLabel = "About Quickx Mobiles"
        },
        ["laptops"] = new CategoryConfigDto
        {
            Id = "laptops",
            NavLabel = "Laptops & Tablets",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Electronics & Appliances", PageId = "electronics" },
                new() { Label = "Laptops & Computers", PageId = "laptops" },
                new() { Label = "Laptops & Tablets in Bhubaneshwar" }
            },
            H1Title = "820 Laptops & Tablets in {city} - Buy & Sell Used & New Laptops, MacBooks & iPads",
            Description = "Explore certified pre-owned MacBooks, gaming laptops, business notebooks, iPads, and Android tablets from verified individual owners & trusted tech refurbishers.",
            AdsCountLabel = "820 LAPTOPS & TABLETS ADS NEAR {CITY}",
            SearchPlaceholder = "Find Laptops, MacBooks, iPads, Gaming PC, Tablets, Accessories...",
            ParentCategoryLabel = "Electronics & Appliances",
            SubCategoryHeading = "CATEGORIES",
            SubCategories = new()
            {
                new() { Label = "All Laptops & Tablets", Value = "all", Count = 820 },
                new() { Label = "Apple MacBooks (Air / Pro)", Value = "Apple MacBooks (Air / Pro)", Count = 240 },
                new() { Label = "Windows & Business Laptops", Value = "Windows & Business Laptops", Count = 290 },
                new() { Label = "Gaming Laptops (RTX / GTX)", Value = "Gaming Laptops (RTX / GTX)", Count = 185 },
                new() { Label = "Apple iPads & Pro", Value = "Apple iPads & Pro", Count = 65 },
                new() { Label = "Android & Graphics Tablets", Value = "Android & Graphics Tablets", Count = 40 }
            },
            BudgetSectionTitle = "BUDGET",
            BudgetMinDefault = 12000,
            BudgetMaxDefault = 180000,
            BudgetHistogram = new() { 18, 42, 75, 96, 85, 62, 45, 28, 16 },
            BrandSectionTitle = "BRAND / MAKE",
            Brands = new()
            {
                new() { Label = "Apple", Value = "Apple", Count = 325 },
                new() { Label = "Dell", Value = "Dell", Count = 190 },
                new() { Label = "HP", Value = "HP", Count = 175 },
                new() { Label = "Lenovo (ThinkPad/IdeaPad)", Value = "Lenovo", Count = 140 },
                new() { Label = "ASUS (ROG / TUF / ZenBook)", Value = "ASUS", Count = 110 },
                new() { Label = "Acer (Predator / Swift)", Value = "Acer", Count = 65 },
                new() { Label = "Samsung Galaxy Tab", Value = "Samsung", Count = 45 }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "popularDeviceType",
                    Title = "POPULAR DEVICE TYPES",
                    Type = "pill-toggle",
                    Options = new()
                    {
                        new() { Label = "Laptops", Value = "Laptops" },
                        new() { Label = "MacBooks", Value = "MacBooks" },
                        new() { Label = "iPads", Value = "iPads" },
                        new() { Label = "Gaming Laptops", Value = "Gaming Laptops" },
                        new() { Label = "Tablets", Value = "Tablets" },
                        new() { Label = "Accessories", Value = "Accessories" }
                    }
                },
                new()
                {
                    Id = "processor",
                    Title = "PROCESSOR",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Apple Silicon (M1 / M2 / M3)", Value = "Apple Silicon (M1 / M2 / M3)" },
                        new() { Label = "Intel Core i7 / i9", Value = "Intel Core i7 / i9" },
                        new() { Label = "Intel Core i5", Value = "Intel Core i5" },
                        new() { Label = "AMD Ryzen 7 / 9", Value = "AMD Ryzen 7 / 9" },
                        new() { Label = "AMD Ryzen 5", Value = "AMD Ryzen 5" }
                    }
                },
                new()
                {
                    Id = "condition",
                    Title = "CONDITION & WARRANTY",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Like New / Mint Condition", Value = "Like New / Mint Condition" },
                        new() { Label = "Under Brand Warranty", Value = "Under Brand Warranty" },
                        new() { Label = "With Original Bill & Box", Value = "With Original Bill & Box" },
                        new() { Label = "Certified Refurbished", Value = "Certified Refurbished" }
                    }
                }
            },
            PromoTitle = "Upgrading your Laptop or Tablet?",
            PromoSubtitle = "Sell your used MacBook, Windows PC, or iPad directly to serious local buyers in {city} with 0% brokerage.",
            PromoCta = "POST TECH AD FREE",
            PopularSearchesHeading = "POPULAR LAPTOP & TABLET SEARCHES IN {CITY}",
            PopularSearches = new() { "MacBook Air M2 16GB", "Dell XPS 13 i7", "ASUS ROG Strix RTX 4060", "iPad Pro 11 M1 WiFi", "ThinkPad T14 Ryzen 7", "MacBook Pro 14 M1 Pro", "Samsung Galaxy Tab S8 Ultra" },
            FooterAboutLabel = "About Quickx Laptops & Tablets"
        },
        ["furniture"] = new CategoryConfigDto
        {
            Id = "furniture",
            NavLabel = "Furniture",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Furniture & Home Decor in Bhubaneshwar" }
            },
            H1Title = "540 Used Furniture & Home Decor in {city} - Beds, Sofas & Dining",
            Description = "Discover solid wood beds, L-shaped sofas, ergonomic office desks, and dining sets in {city}.",
            AdsCountLabel = "540 Furniture ads near {city}",
            SearchPlaceholder = "Search Sheesham Beds, Sofas, Wardrobes, Study Tables...",
            SubCategoryHeading = "Furniture",
            SubCategories = new()
            {
                new() { Label = "All Furniture", Value = "all", Count = 540 },
                new() { Label = "Beds & Wardrobes", Value = "Beds & Wardrobes", Count = 195 },
                new() { Label = "Sofa & Dining", Value = "Sofa & Dining", Count = 180 },
                new() { Label = "Office & Study Furniture", Value = "Office & Study Furniture", Count = 165 }
            },
            BudgetMinDefault = 1500,
            BudgetMaxDefault = 80000,
            BudgetHistogram = new() { 24, 52, 86, 94, 70, 48, 30, 18, 12 },
            Brands = new()
            {
                new() { Label = "Pepperfry", Value = "Pepperfry" },
                new() { Label = "Urban Ladder", Value = "Urban Ladder" },
                new() { Label = "IKEA", Value = "IKEA" },
                new() { Label = "Wakefit", Value = "Wakefit" },
                new() { Label = "Nilkamal", Value = "Nilkamal" }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "material",
                    Title = "MATERIAL",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Solid Sheesham Wood", Value = "Solid Sheesham Wood" },
                        new() { Label = "Teak Wood", Value = "Teak Wood" },
                        new() { Label = "Engineered Wood", Value = "Engineered Wood" },
                        new() { Label = "Velvet & Foam", Value = "Velvet & Foam" }
                    }
                }
            },
            PromoTitle = "Buyers are waiting...",
            PromoSubtitle = "Turn unused furniture into instant cash in {city}",
            PromoCta = "SELL FURNITURE FREE",
            PopularSearchesHeading = "POPULAR FURNITURE SEARCHES IN {CITY}",
            PopularSearches = new() { "Sheesham King Bed", "L-Shaped Velvet Sofa", "Ergonomic Study Desk", "Teak Dining Table" },
            FooterAboutLabel = "About Quickx Furniture"
        },
        ["bicycles"] = new CategoryConfigDto
        {
            Id = "bicycles",
            NavLabel = "Bicycles",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Bikes", PageId = "motorcycles" },
                new() { Label = "Bicycles in Bhubaneshwar" }
            },
            H1Title = "320 Used Bicycles & E-Bikes in {city} - MTB, Road & Gear Cycles",
            Description = "Shop geared mountain bikes, hybrid road bicycles, and kids cycles from Firefox, Hero, Trek, and Btwin in {city}.",
            AdsCountLabel = "320 Bicycle ads near {city}",
            SearchPlaceholder = "Search Firefox MTB, Hero Sprint, Hybrid Cycles, Electric Cycles...",
            SubCategoryHeading = "Bicycles",
            SubCategories = new()
            {
                new() { Label = "All Bicycles", Value = "all", Count = 320 },
                new() { Label = "MTB & Geared Cycles", Value = "MTB & Geared Cycles", Count = 185 },
                new() { Label = "Road & Hybrid Cycles", Value = "Road & Hybrid Cycles", Count = 90 },
                new() { Label = "Electric Bicycles", Value = "Electric Bicycles", Count = 45 }
            },
            BudgetMinDefault = 2000,
            BudgetMaxDefault = 65000,
            BudgetHistogram = new() { 22, 48, 84, 92, 72, 44, 28, 16, 10 },
            Brands = new()
            {
                new() { Label = "Firefox", Value = "Firefox" },
                new() { Label = "Btwin / Decathlon", Value = "Btwin / Decathlon" },
                new() { Label = "Hero Cycles", Value = "Hero Cycles" },
                new() { Label = "Trek", Value = "Trek" }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "cycleType",
                    Title = "CYCLE TYPE",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Mountain Bike (MTB)", Value = "Mountain Bike (MTB)" },
                        new() { Label = "Hybrid / City", Value = "Hybrid / City" },
                        new() { Label = "Electric Bike", Value = "Electric Bike" }
                    }
                }
            },
            PromoTitle = "Buyers are waiting...",
            PromoSubtitle = "List your bicycle today and reach fitness riders in {city}",
            PromoCta = "SELL CYCLE FREE",
            PopularSearchesHeading = "POPULAR BICYCLE SEARCHES IN {CITY}",
            PopularSearches = new() { "Firefox 21-Speed MTB", "Decathlon Rockrider", "Hero Lectro E-Cycle" },
            FooterAboutLabel = "About Quickx Bicycles"
        },
        ["appliances"] = new CategoryConfigDto
        {
            Id = "appliances",
            NavLabel = "Fridge & Washing",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Electronics & Appliances", PageId = "electronics" },
                new() { Label = "Fridges & Washing Machines in Bhubaneshwar" }
            },
            H1Title = "410 Used Refrigerators & Washing Machines in {city}",
            Description = "Buy verified frost-free refrigerators, front-load washing machines, and inverter ACs from LG, Samsung, Whirlpool, and Bosch in {city}.",
            AdsCountLabel = "410 Appliance ads near {city}",
            SearchPlaceholder = "Search LG Refrigerator, Bosch Front Load, Split AC, Microwave...",
            SubCategoryHeading = "Fridge & Washing Machines",
            SubCategories = new()
            {
                new() { Label = "All Appliances", Value = "all", Count = 410 },
                new() { Label = "Refrigerators", Value = "Refrigerators", Count = 180 },
                new() { Label = "Washing Machines", Value = "Washing Machines", Count = 165 },
                new() { Label = "ACs & Kitchen", Value = "ACs & Kitchen", Count = 65 }
            },
            BudgetMinDefault = 4000,
            BudgetMaxDefault = 60000,
            BudgetHistogram = new() { 20, 44, 78, 92, 74, 52, 34, 20, 12 },
            Brands = new()
            {
                new() { Label = "LG", Value = "LG" },
                new() { Label = "Samsung", Value = "Samsung" },
                new() { Label = "Whirlpool", Value = "Whirlpool" },
                new() { Label = "Bosch", Value = "Bosch" },
                new() { Label = "IFB", Value = "IFB" }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "energyRating",
                    Title = "ENERGY RATING",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "5 Star Inverter", Value = "5 Star Inverter" },
                        new() { Label = "4 Star", Value = "4 Star" },
                        new() { Label = "3 Star", Value = "3 Star" }
                    }
                }
            },
            PromoTitle = "Buyers are waiting...",
            PromoSubtitle = "Moving or upgrading? Sell your home appliances fast in {city}",
            PromoCta = "SELL APPLIANCE FREE",
            PopularSearchesHeading = "POPULAR APPLIANCE SEARCHES IN {CITY}",
            PopularSearches = new() { "LG Double Door Fridge", "Bosch 7kg Front Load", "Samsung Inverter AC" },
            FooterAboutLabel = "About Quickx Appliances"
        },
        ["electronics"] = new CategoryConfigDto
        {
            Id = "electronics",
            NavLabel = "Electronics",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Electronics & Gadgets in Bhubaneshwar" }
            },
            H1Title = "690 Used Electronics, TVs, Drones & Audio in {city}",
            Description = "Explore 4K Smart TVs, MacBooks, DJI camera drones, smartwatches, and JBL party speakers in {city}.",
            AdsCountLabel = "690 Electronics ads near {city}",
            SearchPlaceholder = "Search Sony 4K TV, MacBook, DJI Drone, Apple Watch, JBL Speaker...",
            SubCategoryHeading = "Electronics",
            SubCategories = new()
            {
                new() { Label = "All Electronics", Value = "all", Count = 690 },
                new() { Label = "Smart TVs & Streaming", Value = "Smart TVs & Streaming", Count = 210 },
                new() { Label = "Camera Drones & Quadcopters", Value = "Camera Drones & Quadcopters", Count = 140 },
                new() { Label = "Smart Watches & Wearables", Value = "Smart Watches & Wearables", Count = 185 },
                new() { Label = "Audio & Party DJ Speakers", Value = "Audio & Party DJ Speakers", Count = 155 }
            },
            BudgetMinDefault = 1500,
            BudgetMaxDefault = 180000,
            BudgetHistogram = new() { 22, 46, 80, 94, 76, 52, 34, 22, 14 },
            Brands = new()
            {
                new() { Label = "Sony", Value = "Sony" },
                new() { Label = "Apple", Value = "Apple" },
                new() { Label = "Samsung", Value = "Samsung" },
                new() { Label = "DJI", Value = "DJI" },
                new() { Label = "JBL", Value = "JBL" }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "connectivity",
                    Title = "CONNECTIVITY",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Wi-Fi & HDMI", Value = "Wi-Fi & HDMI" },
                        new() { Label = "Bluetooth 5.3", Value = "Bluetooth 5.3" },
                        new() { Label = "GPS + Cellular", Value = "GPS + Cellular" }
                    }
                }
            },
            PromoTitle = "Buyers are waiting...",
            PromoSubtitle = "Sell your TV, drone, camera, or speaker at 0% fee in {city}",
            PromoCta = "SELL ELECTRONICS FREE",
            PopularSearchesHeading = "POPULAR ELECTRONICS SEARCHES IN {CITY}",
            PopularSearches = new() { "Sony 55-inch 4K TV", "DJI Mini 3 Pro", "Apple Watch Ultra", "JBL PartyBox" },
            FooterAboutLabel = "About Quickx Electronics"
        },
        ["hobbies"] = new CategoryConfigDto
        {
            Id = "hobbies",
            NavLabel = "Books, Sports & Hobbies",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Books, Sports & Hobbies in Bhubaneshwar" }
            },
            H1Title = "380 Books, Sports Gear, Gym & Musical Instruments in {city}",
            Description = "Buy acoustic guitars, motorized treadmills, English willow cricket bats, competitive exam books, and board games in {city}.",
            AdsCountLabel = "380 Hobbies & Sports ads near {city}",
            SearchPlaceholder = "Search Yamaha Guitar, Treadmill, Cricket Bat, UPSC Books, Keyboard...",
            SubCategoryHeading = "Books, Sports & Hobbies",
            SubCategories = new()
            {
                new() { Label = "All Hobbies & Sports", Value = "all", Count = 380 },
                new() { Label = "Musical Instruments", Value = "Musical Instruments", Count = 115 },
                new() { Label = "Gym & Fitness Equipment", Value = "Gym & Fitness Equipment", Count = 105 },
                new() { Label = "Books & Novels", Value = "Books & Novels", Count = 90 },
                new() { Label = "Sports Gear & Cricket Kits", Value = "Sports Gear & Cricket Kits", Count = 70 }
            },
            BudgetMinDefault = 400,
            BudgetMaxDefault = 40000,
            BudgetHistogram = new() { 26, 54, 86, 90, 66, 42, 26, 16, 10 },
            Brands = new()
            {
                new() { Label = "Yamaha", Value = "Yamaha" },
                new() { Label = "Decathlon / Domyos", Value = "Decathlon / Domyos" },
                new() { Label = "SG / SS Cricket", Value = "SG / SS Cricket" },
                new() { Label = "Roland / Casio", Value = "Roland / Casio" },
                new() { Label = "Penguin / HarperCollins", Value = "Penguin / HarperCollins" }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "popularInterest",
                    Title = "POPULAR INTERESTS",
                    Type = "pill-toggle",
                    Options = new()
                    {
                        new() { Label = "Musical", Value = "Musical" },
                        new() { Label = "Gym & Fitness", Value = "Gym & Fitness" },
                        new() { Label = "Books", Value = "Books" },
                        new() { Label = "Outdoor Sports", Value = "Outdoor Sports" }
                    }
                }
            },
            PromoTitle = "Buyers are waiting...",
            PromoSubtitle = "Pass along books, gym weights, or guitars to enthusiasts in {city}",
            PromoCta = "SELL HOBBY GEAR FREE",
            PopularSearchesHeading = "POPULAR HOBBY SEARCHES IN {CITY}",
            PopularSearches = new() { "Yamaha F310 Guitar", "Motorized Treadmill", "UPSC Books Set", "SS English Willow Bat" },
            FooterAboutLabel = "About Quickx Hobbies"
        },
        ["fashion"] = new CategoryConfigDto
        {
            Id = "fashion",
            NavLabel = "Fashion",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Fashion & Apparel in Bhubaneshwar" }
            },
            H1Title = "490 Men's & Women's Fashion, Ethnic Wear & Sneakers in {city}",
            Description = "Shop bridal lehengas, Banarasi silk sarees, Zara jackets, Raymond suits, and authentic Air Jordan sneakers in {city}.",
            AdsCountLabel = "490 Fashion ads near {city}",
            SearchPlaceholder = "Search Bridal Lehenga, Banarasi Saree, Zara Jacket, Sneakers...",
            SubCategoryHeading = "Fashion",
            SubCategories = new()
            {
                new() { Label = "All Fashion", Value = "all", Count = 490 },
                new() { Label = "Designer & Bridal Wear", Value = "Designer & Bridal Wear", Count = 135 },
                new() { Label = "Women's Ethnic & Sarees", Value = "Women's Ethnic & Sarees", Count = 120 },
                new() { Label = "Winter Wear & Jackets", Value = "Winter Wear & Jackets", Count = 105 },
                new() { Label = "Footwear & Sneakers", Value = "Footwear & Sneakers", Count = 130 }
            },
            BudgetMinDefault = 500,
            BudgetMaxDefault = 25000,
            BudgetHistogram = new() { 28, 56, 88, 90, 66, 42, 26, 16, 10 },
            Brands = new()
            {
                new() { Label = "Zara", Value = "Zara" },
                new() { Label = "Manyavar", Value = "Manyavar" },
                new() { Label = "Raymond", Value = "Raymond" },
                new() { Label = "Nike / Adidas", Value = "Nike / Adidas" },
                new() { Label = "Levi's", Value = "Levi's" }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "genderFit",
                    Title = "GENDER / FIT",
                    Type = "pill-toggle",
                    Options = new()
                    {
                        new() { Label = "Women", Value = "Women" },
                        new() { Label = "Men", Value = "Men" },
                        new() { Label = "Ethnic", Value = "Ethnic" },
                        new() { Label = "Unisex", Value = "Unisex" }
                    }
                }
            },
            PromoTitle = "Buyers are waiting...",
            PromoSubtitle = "Clear your closet! List pre-loved outfits or sneakers at 0% fee",
            PromoCta = "SELL FOR FREE",
            PopularSearchesHeading = "POPULAR FASHION SEARCHES IN {CITY}",
            PopularSearches = new() { "Bridal Silk Lehenga", "Zara Biker Jacket", "Nike Air Jordan 1", "Banarasi Silk Saree" },
            FooterAboutLabel = "About Quickx Fashion"
        },
        ["jobs"] = new CategoryConfigDto
        {
            Id = "jobs",
            NavLabel = "Jobs",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Jobs in India", PageId = "jobs" },
                new() { Label = "Jobs in Bhubaneshwar" }
            },
            H1Title = "Jobs in {city} - Find Full-Time, Part-Time & Delivery Jobs",
            Description = "Explore 219 active job vacancies in {city}. Direct hiring for delivery executives, banking staff, telecallers, security, retail, and remote work.",
            AdsCountLabel = "Showing results for \"jobs\" · 219 Ads",
            SearchPlaceholder = "Find Jobs, Delivery Partners, Telecalling, Banking, IT, Work From Home...",
            SubCategoryHeading = "All Categories",
            SubCategories = new()
            {
                new() { Label = "All Job Categories", Value = "all", Count = 219 },
                new() { Label = "Delivery Partners & Drivers", Value = "Delivery Partners & Drivers", Count = 85 },
                new() { Label = "Banking & Finance", Value = "Banking & Finance", Count = 42 },
                new() { Label = "Telecaller & BPO / Care", Value = "Telecaller & BPO / Care", Count = 34 },
                new() { Label = "Retail & Sales Executives", Value = "Retail & Sales Executives", Count = 28 },
                new() { Label = "Security & Guard Facility", Value = "Security & Guard Facility", Count = 18 },
                new() { Label = "Work From Home / Remote", Value = "Work From Home / Remote", Count = 12 }
            },
            BudgetSectionTitle = "SALARY / BUDGET",
            BudgetMinDefault = 10000,
            BudgetMaxDefault = 75000,
            BudgetHistogram = new() { 20, 48, 86, 94, 72, 48, 32, 22, 14 },
            Brands = new(),
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "salaryPeriod",
                    Title = "SALARY PERIOD",
                    Type = "pill-toggle",
                    Options = new()
                    {
                        new() { Label = "Monthly", Value = "Monthly" },
                        new() { Label = "Weekly", Value = "Weekly" },
                        new() { Label = "Daily", Value = "Daily" },
                        new() { Label = "Per Hour", Value = "Per Hour" }
                    }
                },
                new()
                {
                    Id = "jobType",
                    Title = "JOB TYPE",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Full-Time", Value = "Full-Time", Count = 142 },
                        new() { Label = "Part-Time", Value = "Part-Time", Count = 48 },
                        new() { Label = "Work From Home", Value = "Work From Home", Count = 22 },
                        new() { Label = "Internship", Value = "Internship", Count = 7 }
                    }
                }
            },
            PromoTitle = "Employers are hiring near you!",
            PromoSubtitle = "Post your job vacancy today and connect directly with verified local candidates.",
            PromoCta = "POST A JOB FREE",
            PopularSearchesHeading = "POPULAR JOB SEARCHES IN {CITY}",
            PopularSearches = new() { "Delivery Partner Jobs", "Back Office Banking", "Part Time Work From Home", "Security Guard Job" },
            FooterAboutLabel = "About Quickx Jobs"
        },
        ["pets"] = new CategoryConfigDto
        {
            Id = "pets",
            NavLabel = "Pets",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Pets & Animals", PageId = "pets" },
                new() { Label = "Pets, Dogs & Pet Care Accessories in Bhubaneshwar" }
            },
            H1Title = "740 Pets, Dogs & Pet Care Accessories in {city} - Buy, Adopt & Accessories",
            Description = "Find healthy vaccinated puppies, trained dogs, Persian cats, exotic fishes, premium pet food, cages and accessories in {city}.",
            AdsCountLabel = "740 PETS & DOGS ADS NEAR {CITY}",
            SearchPlaceholder = "Find Dogs, Puppies, Pet Food, Aquariums, Cats, Birds, Accessories...",
            SubCategoryHeading = "All Pets & Animals",
            SubCategories = new()
            {
                new() { Label = "All Pets & Animals", Value = "all", Count = 740 },
                new() { Label = "Dogs & Puppies", Value = "Dogs & Puppies", Count = 320 },
                new() { Label = "Pet Food & Nutrition", Value = "Pet Food & Nutrition", Count = 150 },
                new() { Label = "Pet Accessories & Cages", Value = "Pet Accessories & Cages", Count = 110 },
                new() { Label = "Fish & Aquariums", Value = "Fish & Aquariums", Count = 85 },
                new() { Label = "Cats & Kittens", Value = "Cats & Kittens", Count = 50 }
            },
            BudgetMinDefault = 499,
            BudgetMaxDefault = 35000,
            BudgetHistogram = new() { 22, 46, 82, 95, 74, 52, 36, 22, 14 },
            BrandSectionTitle = "PET / DOG BREED",
            Brands = new()
            {
                new() { Label = "Golden Retriever", Value = "Golden Retriever" },
                new() { Label = "German Shepherd", Value = "German Shepherd" },
                new() { Label = "Labrador Retriever", Value = "Labrador Retriever" },
                new() { Label = "Shih Tzu", Value = "Shih Tzu" },
                new() { Label = "Siberian Husky", Value = "Siberian Husky" },
                new() { Label = "Persian Cat", Value = "Persian Cat" }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "petType",
                    Title = "POPULAR PET TYPES",
                    Type = "pill-toggle",
                    Options = new()
                    {
                        new() { Label = "Dogs & Pups", Value = "Dogs & Pups" },
                        new() { Label = "Cats", Value = "Cats" },
                        new() { Label = "Aquarium & Fish", Value = "Aquarium & Fish" },
                        new() { Label = "Pet Food", Value = "Pet Food" },
                        new() { Label = "Accessories", Value = "Accessories" }
                    }
                },
                new()
                {
                    Id = "petHealth",
                    Title = "VACCINATION & HEALTH",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Fully Vaccinated", Value = "Fully Vaccinated" },
                        new() { Label = "Dewormed", Value = "Dewormed" },
                        new() { Label = "KCI Registered", Value = "KCI Registered" },
                        new() { Label = "Vet Health Certified", Value = "Vet Health Certified" }
                    }
                }
            },
            PromoTitle = "Pet lovers are waiting...",
            PromoSubtitle = "Looking for a loving home for puppies? Post your pet ad today with zero brokerage.",
            PromoCta = "POST PET AD FREE",
            PopularSearchesHeading = "POPULAR PET SEARCHES IN {CITY}",
            PopularSearches = new() { "Golden Retriever Puppy", "German Shepherd KCI", "Persian Cat Kitten", "Royal Canin Dog Food" },
            FooterAboutLabel = "About Quickx Pets"
        },
        ["ev-autos"] = new CategoryConfigDto
        {
            Id = "ev-autos",
            NavLabel = "EV Auto Rickshaws",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Commercial Vehicles", PageId = "ev-autos" },
                new() { Label = "Auto Rickshaws", PageId = "ev-autos" },
                new() { Label = "Electric Auto Rickshaws & E-Rickshaws in Bhubaneshwar" }
            },
            H1Title = "420 Electric Auto Rickshaws & E-Rickshaws in {city} - Buy Used & New EV Autos",
            Description = "Explore certified electric passenger auto rickshaws, battery operated e-rickshaws, e-loaders, and lithium-ion commercial 3-wheelers in {city}.",
            AdsCountLabel = "420 EV AUTO RICKSHAW ADS NEAR {CITY}",
            SearchPlaceholder = "Find Mahindra Treo, Bajaj RE EV, Piaggio Ape E-City, Battery E-Rickshaw...",
            SubCategoryHeading = "All Commercial EV 3-Wheelers",
            SubCategories = new()
            {
                new() { Label = "All Commercial EV 3-Wheelers", Value = "all", Count = 420 },
                new() { Label = "Passenger EV Auto (3+1 / 4+1)", Value = "Passenger EV Auto (3+1 / 4+1)", Count = 210 },
                new() { Label = "Battery E-Rickshaw / Toto", Value = "Battery E-Rickshaw / Toto", Count = 115 },
                new() { Label = "Electric Cargo & E-Loader", Value = "Electric Cargo & E-Loader", Count = 55 },
                new() { Label = "High Speed L5M Auto Rickshaw", Value = "High Speed L5M Auto Rickshaw", Count = 25 },
                new() { Label = "EV Spare Parts & Li-ion Batteries", Value = "EV Spare Parts & Li-ion Batteries", Count = 15 }
            },
            BudgetMinDefault = 45000,
            BudgetMaxDefault = 350000,
            BudgetHistogram = new() { 18, 42, 76, 94, 82, 58, 40, 26, 16 },
            BrandSectionTitle = "BRAND / MAKE",
            Brands = new()
            {
                new() { Label = "Mahindra Electric (Treo / Zor)", Value = "Mahindra Electric (Treo / Zor)" },
                new() { Label = "Bajaj Auto (RE E-Tec / Maxima)", Value = "Bajaj Auto (RE E-Tec / Maxima)" },
                new() { Label = "Piaggio (Ape E-City / E-Xtra)", Value = "Piaggio (Ape E-City / E-Xtra)" },
                new() { Label = "Atul Auto (Elite / Mobili)", Value = "Atul Auto (Elite / Mobili)" },
                new() { Label = "Kinetic Green (Safargaz / Super Jumbo)", Value = "Kinetic Green (Safargaz / Super Jumbo)" },
                new() { Label = "Saera Electric (Mayuri)", Value = "Saera Electric (Mayuri)" },
                new() { Label = "YC Electric (Yatri / E-Loader)", Value = "YC Electric (Yatri / E-Loader)" }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "vehicleType",
                    Title = "VEHICLE TYPE",
                    Type = "pill-toggle",
                    Options = new()
                    {
                        new() { Label = "Passenger E-Auto", Value = "Passenger E-Auto" },
                        new() { Label = "E-Rickshaw (Toto)", Value = "E-Rickshaw (Toto)" },
                        new() { Label = "E-Loader / Cargo", Value = "E-Loader / Cargo" },
                        new() { Label = "High Speed L5M", Value = "High Speed L5M" }
                    }
                },
                new()
                {
                    Id = "batteryType",
                    Title = "BATTERY TYPE",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Lithium-ion (Swappable / Fixed)", Value = "Lithium-ion (Swappable / Fixed)" },
                        new() { Label = "Lead-Acid (Tubular / SMF)", Value = "Lead-Acid (Tubular / SMF)" }
                    }
                },
                new()
                {
                    Id = "verificationPermits",
                    Title = "VERIFICATION & PERMITS",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Verified Seller", Value = "Verified Seller" },
                        new() { Label = "Commercial Permit Ready", Value = "Commercial Permit Ready" },
                        new() { Label = "Single Owner", Value = "Single Owner" },
                        new() { Label = "With Charger & Fast Charging", Value = "With Charger & Fast Charging" },
                        new() { Label = "Battery Under Warranty", Value = "Battery Under Warranty" }
                    }
                }
            },
            PromoTitle = "Selling your EV Auto or E-Rickshaw?",
            PromoSubtitle = "Connect with commercial drivers and fleet operators in {city} with 0% brokerage.",
            PromoCta = "POST EV AD FREE",
            PopularSearchesHeading = "POPULAR EV AUTO SEARCHES IN {CITY}",
            PopularSearches = new() { "Mahindra Treo Electric Auto", "Bajaj RE E-Tec 9.0", "Piaggio Ape E-City", "Saera Mayuri E-Rickshaw" },
            FooterAboutLabel = "About Quickx EV Autos"
        },
        ["rent-vehicle"] = new CategoryConfigDto
        {
            Id = "rent-vehicle",
            NavLabel = "Rent-Vehicle",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Vehicles", PageId = "cars" },
                new() { Label = "Rent-Vehicle", PageId = "rent-vehicle" },
                new() { Label = "Rent-Vehicle in Bhubaneshwar" }
            },
            H1Title = "580 Commercial & Private Vehicles for Rent - Rent Buses, Cars & Autos",
            Description = "Find affordable self-drive and chauffeur-driven buses, tempo travellers, luxury & economy cars, and commercial autos for rent in {city} with verified permits and zero brokerage.",
            AdsCountLabel = "580 RENT-VEHICLE ADS NEAR {CITY}",
            SearchPlaceholder = "Find Buses, Tempo Travellers, Self-Drive Cars, Autos, Loaders...",
            SubCategoryHeading = "All Rent-Vehicle",
            SubCategories = new()
            {
                new() { Label = "All Rent-Vehicle", Value = "all", Count = 580 },
                new() { Label = "Rent-BUSES", Value = "Rent-BUSES", Count = 140, Description = "Volvo Coaches, Tempo Travellers, School" },
                new() { Label = "Rent-CARS", Value = "Rent-CARS", Count = 280, Description = "Self-Drive Hatchback, SUV, Luxury Cabs" },
                new() { Label = "Rent-AUTOS", Value = "Rent-AUTOS", Count = 160, Description = "Passenger & Cargo E-Rickshaws, Loaders" }
            },
            BudgetSectionTitle = "RENTAL FARE (₹) · PER DAY",
            BudgetMinDefault = 500,
            BudgetMaxDefault = 45000,
            BudgetHistogram = new() { 24, 52, 86, 94, 72, 48, 30, 18, 12 },
            BrandSectionTitle = "POPULAR MODELS & FLEET",
            Brands = new()
            {
                new() { Label = "Force Urbania / Traveller", Value = "Force Urbania / Traveller", Count = 82 },
                new() { Label = "Toyota Innova Crysta / Hycross", Value = "Toyota Innova Crysta / Hycross", Count = 114 },
                new() { Label = "Maruti Swift / Dzire (Self-Drive)", Value = "Maruti Swift / Dzire (Self-Drive)", Count = 96 },
                new() { Label = "Mahindra Scorpio / Thar 4x4", Value = "Mahindra Scorpio / Thar 4x4", Count = 62 },
                new() { Label = "Volvo 9600 AC Multi-Axle Bus", Value = "Volvo 9600 AC Multi-Axle Bus", Count = 28 },
                new() { Label = "Bajaj Maxima / Compact Auto", Value = "Bajaj Maxima / Compact Auto", Count = 94 },
                new() { Label = "Tata Winger / Starbus", Value = "Tata Winger / Starbus", Count = 30 },
                new() { Label = "Mahindra Treo Electric Auto", Value = "Mahindra Treo Electric Auto", Count = 54 }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "rentalDuration",
                    Title = "RENTAL DURATION / TYPE",
                    Type = "pill-toggle",
                    Options = new()
                    {
                        new() { Label = "Daily Rental", Value = "Daily Rental" },
                        new() { Label = "Self-Drive", Value = "Self-Drive" },
                        new() { Label = "With Driver", Value = "With Driver" },
                        new() { Label = "Monthly / Lease", Value = "Monthly / Lease" },
                        new() { Label = "Outstation & Tour", Value = "Outstation & Tour" }
                    }
                },
                new()
                {
                    Id = "transmissionFuel",
                    Title = "TRANSMISSION & FUEL",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Diesel", Value = "Diesel", Count = 310 },
                        new() { Label = "Petrol", Value = "Petrol", Count = 140 },
                        new() { Label = "CNG/EV", Value = "CNG/EV", Count = 95 },
                        new() { Label = "Auto", Value = "Auto", Count = 120 },
                        new() { Label = "Manual Transmission", Value = "Manual Transmission", Count = 460 }
                    }
                },
                new()
                {
                    Id = "verificationPermits",
                    Title = "VERIFICATION & PERMITS",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Verified Fleet Operator", Value = "Verified Fleet Operator" },
                        new() { Label = "All India Tourist Permit (AITP)", Value = "All India Tourist Permit (AITP)" },
                        new() { Label = "Commercial Yellow Plate", Value = "Commercial Yellow Plate" },
                        new() { Label = "Self-Drive Certified / Fastag OK", Value = "Self-Drive Certified / Fastag OK" },
                        new() { Label = "Sanitized & Fully Insured", Value = "Sanitized & Fully Insured" }
                    }
                }
            },
            PromoTitle = "Own a Fleet of Buses, Cars, or Autos?",
            PromoSubtitle = "List your commercial & private rental fleet and connect with tourists, corporates, and daily commuters in {city}.",
            PromoCta = "POST RENTAL AD FREE",
            PopularSearchesHeading = "POPULAR VEHICLE RENTALS IN {CITY}",
            PopularSearches = new() { "Force Urbania 17-Seater", "Toyota Innova Crysta Self-Drive", "Volvo 53-Seater AC Bus", "Mahindra Treo EV Auto Rent" },
            FooterAboutLabel = "About Quickx Rent-Vehicle"
        },
        ["rooms"] = new CategoryConfigDto
        {
            Id = "rooms",
            NavLabel = "Rooms & Plots",
            Breadcrumb = new()
            {
                new() { Label = "Home", PageId = "home" },
                new() { Label = "Properties", PageId = "rooms" },
                new() { Label = "Rooms, Plots & Apartments in Bhubaneshwar" }
            },
            H1Title = "610 Rooms, Plots & Apartments in {city} - Buy & Rent Verified Properties",
            Description = "Find verified residential plots, 1BHK/2BHK/3BHK apartments for rent, and student hostels or PG rooms in {city}.",
            AdsCountLabel = "610 Property ads near {city}",
            SearchPlaceholder = "Search 2BHK, PG Hostel, Residential Plots, Apartments...",
            ParentCategoryLabel = "Properties",
            SubCategoryHeading = "Rooms, Plots & Apartments",
            SubCategories = new()
            {
                new() { Label = "All Properties", Value = "all", Count = 610 },
                new() { Label = "Apartments & Flats for Rent", Value = "Apartments & Flats for Rent", Count = 280 },
                new() { Label = "PG & Hostels", Value = "PG & Hostels", Count = 165 },
                new() { Label = "Lands & Plots for Sale", Value = "Lands & Plots for Sale", Count = 165 }
            },
            BudgetMinDefault = 3000,
            BudgetMaxDefault = 4500000,
            BudgetHistogram = new() { 32, 64, 78, 60, 48, 42, 54, 46, 38 },
            Brands = new()
            {
                new() { Label = "Owner Direct", Value = "Owner Direct", Count = 380 },
                new() { Label = "Gated Society", Value = "Gated Society", Count = 145 },
                new() { Label = "RERA Verified", Value = "RERA Verified", Count = 85 }
            },
            ExtraFilterGroups = new()
            {
                new()
                {
                    Id = "condition",
                    Title = "FURNISHING / STATUS",
                    Type = "checkbox",
                    Options = new()
                    {
                        new() { Label = "Ready to Move", Value = "Ready to Move" },
                        new() { Label = "Semi-Furnished", Value = "Semi-Furnished" },
                        new() { Label = "Immediate Mutation Ready", Value = "Immediate Mutation Ready" }
                    }
                }
            },
            PromoTitle = "Buyers & tenants are waiting...",
            PromoSubtitle = "List your flat, PG room or plot today at zero brokerage",
            PromoCta = "POST PROPERTY FREE",
            PopularSearchesHeading = "POPULAR PROPERTY SEARCHES IN {CITY}",
            PopularSearches = new() { "2BHK Rent Bhubaneshwar", "Girls PG Near KIIT", "Plot Near AIIMS Hospital" },
            FooterAboutLabel = "About Quickx Properties"
        }
    };
}
