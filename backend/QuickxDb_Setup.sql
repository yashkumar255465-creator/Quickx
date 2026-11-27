/* ============================================================================
   QUICKX INDIA CLASSIFIEDS - COMPLETE MSSQL (SSMS) DATABASE AND STORED PROCEDURES
   Target Engine : Microsoft SQL Server 2016 SP1 / 2019 / 2022 (SSMS ready)
   Re-runnable   : Yes (Idempotent DDL, Seed, and CREATE OR ALTER Stored Procedures)
   Compatibility : Matches Quickx.Api (.NET 8) Models & React Marketplace Frontend
   ============================================================================ */

SET NOCOUNT ON;
GO

/* ----------------------------------------------------------------------------
   1. CREATE AND SELECT DATABASE
   ---------------------------------------------------------------------------- */
IF DB_ID(N'QuickxDb') IS NULL
BEGIN
    CREATE DATABASE [QuickxDb];
END
GO

USE [QuickxDb];
GO

/* ----------------------------------------------------------------------------
   2. TABLES (IDEMPOTENT SCHEMA)
   ---------------------------------------------------------------------------- */

-- 2A. Categories
IF OBJECT_ID(N'dbo.Categories', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Categories
    (
        Id                     NVARCHAR(32)   NOT NULL PRIMARY KEY,
        NavLabel               NVARCHAR(64)   NOT NULL,
        H1Title                NVARCHAR(200)  NOT NULL,
        Description            NVARCHAR(500)  NOT NULL,
        AdsCountLabel          NVARCHAR(120)  NOT NULL,
        SearchPlaceholder      NVARCHAR(200)  NOT NULL,
        ParentCategoryLabel    NVARCHAR(120)  NULL,
        SubCategoryHeading     NVARCHAR(120)  NOT NULL,
        BudgetSectionTitle     NVARCHAR(120)  NULL,
        BudgetMinDefault       DECIMAL(18, 2) NOT NULL CONSTRAINT DF_Categories_BudgetMin DEFAULT (0),
        BudgetMaxDefault       DECIMAL(18, 2) NOT NULL CONSTRAINT DF_Categories_BudgetMax DEFAULT (100000),
        BrandSectionTitle      NVARCHAR(120)  NULL,
        PromoTitle             NVARCHAR(160)  NOT NULL,
        PromoSubtitle          NVARCHAR(300)  NOT NULL,
        PromoCta               NVARCHAR(80)   NOT NULL,
        PopularSearchesHeading NVARCHAR(120)  NOT NULL,
        FooterAboutLabel       NVARCHAR(120)  NOT NULL,
        DisplayOrder           INT            NOT NULL CONSTRAINT DF_Categories_Order DEFAULT (0),
        CreatedAtUtc           DATETIME2(3)   NOT NULL CONSTRAINT DF_Categories_CreatedAt DEFAULT (SYSUTCDATETIME())
    );
END
GO

-- 2B. Locations
IF OBJECT_ID(N'dbo.Locations', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Locations
    (
        Id              INT            IDENTITY(1,1) NOT NULL PRIMARY KEY,
        StateName       NVARCHAR(64)   NOT NULL,
        CityName        NVARCHAR(80)   NOT NULL,
        DisplayLocation NVARCHAR(120)  NOT NULL,
        AreaName        NVARCHAR(64)   NOT NULL,
        DefaultAdCount  INT            NOT NULL CONSTRAINT DF_Locations_Count DEFAULT (0),
        IsPopular       BIT            NOT NULL CONSTRAINT DF_Locations_Popular DEFAULT (1),
        CONSTRAINT UQ_Locations_City_Area UNIQUE (DisplayLocation, AreaName)
    );
END
GO

-- 2C. Listings
IF OBJECT_ID(N'dbo.Listings', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Listings
    (
        Id                  NVARCHAR(64)   NOT NULL PRIMARY KEY,
        Title               NVARCHAR(120)  NOT NULL,
        Price               DECIMAL(18, 2) NOT NULL,
        PriceSuffix         NVARCHAR(24)   NULL,
        SalaryRangeText     NVARCHAR(64)   NULL,
        SalaryPeriod        NVARCHAR(32)   NULL,
        JobType             NVARCHAR(48)   NULL,
        RecruiterStatus     NVARCHAR(64)   NULL,
        GenderFit           NVARCHAR(32)   NULL,
        Size                NVARCHAR(32)   NULL,
        PopularInterest     NVARCHAR(64)   NULL,
        ItemType            NVARCHAR(64)   NULL,
        Owners              NVARCHAR(24)   NULL,
        PetType             NVARCHAR(64)   NULL,
        PetAgeGroup         NVARCHAR(64)   NULL,
        PetHealth           NVARCHAR(64)   NULL,
        VehicleType         NVARCHAR(64)   NULL,
        BatteryType         NVARCHAR(64)   NULL,
        VerificationPermits NVARCHAR(80)   NULL,
        RentalDuration      NVARCHAR(64)   NULL,
        TransmissionFuel    NVARCHAR(64)   NULL,
        SeatingCapacity     NVARCHAR(64)   NULL,
        CategoryPage        NVARCHAR(32)   NOT NULL,
        SubCategory         NVARCHAR(80)   NOT NULL,
        Brand               NVARCHAR(80)   NULL,
        [Year]              INT            NULL,
        FuelType            NVARCHAR(32)   NULL,
        Transmission        NVARCHAR(32)   NULL,
        Storage             NVARCHAR(32)   NULL,
        [Condition]         NVARCHAR(64)   NOT NULL,
        Material            NVARCHAR(48)   NULL,
        FurnitureType       NVARCHAR(64)   NULL,
        EngineCC            NVARCHAR(32)   NULL,
        DriveType           NVARCHAR(48)   NULL,
        KmsDriven           NVARCHAR(48)   NULL,
        CycleType           NVARCHAR(48)   NULL,
        WheelSize           NVARCHAR(32)   NULL,
        ApplianceType       NVARCHAR(64)   NULL,
        Capacity            NVARCHAR(48)   NULL,
        EnergyRating        NVARCHAR(32)   NULL,
        DeviceType          NVARCHAR(64)   NULL,
        Connectivity        NVARCHAR(48)   NULL,
        SpecsLine           NVARCHAR(200)  NULL,
        Location            NVARCHAR(120)  NOT NULL,
        Area                NVARCHAR(64)   NOT NULL,
        City                NVARCHAR(80)   NOT NULL,
        DateLabel           NVARCHAR(32)   NOT NULL CONSTRAINT DF_Listings_DateLabel DEFAULT (N'TODAY'),
        [Timestamp]         BIGINT         NOT NULL,
        Featured            BIT            NOT NULL CONSTRAINT DF_Listings_Featured DEFAULT (0),
        VerifiedUser        BIT            NOT NULL CONSTRAINT DF_Listings_Verified DEFAULT (0),
        Elite               BIT            NOT NULL CONSTRAINT DF_Listings_Elite DEFAULT (0),
        ShowCallIcon        BIT            NOT NULL CONSTRAINT DF_Listings_Call DEFAULT (0),
        Image               NVARCHAR(MAX)  NOT NULL,
        PhotosJson          NVARCHAR(MAX)  NOT NULL CONSTRAINT DF_Listings_PhotosJson DEFAULT (N'[]'),
        Description         NVARCHAR(4000) NOT NULL,
        SellerName          NVARCHAR(64)   NOT NULL,
        SellerSince         NVARCHAR(64)   NOT NULL CONSTRAINT DF_Listings_SellerSince DEFAULT (N'Member since 2026'),
        SellerPhone         NVARCHAR(24)   NULL,
        HomeSection         NVARCHAR(24)   NULL,
        CreatedAtUtc        DATETIME2(3)   NOT NULL CONSTRAINT DF_Listings_CreatedAt DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT FK_Listings_Category FOREIGN KEY (CategoryPage) REFERENCES dbo.Categories(Id)
    );

    CREATE INDEX IX_Listings_CategoryPage ON dbo.Listings(CategoryPage);
    CREATE INDEX IX_Listings_SubCategory  ON dbo.Listings(SubCategory);
    CREATE INDEX IX_Listings_Area         ON dbo.Listings(Area);
    CREATE INDEX IX_Listings_City         ON dbo.Listings(City);
    CREATE INDEX IX_Listings_Price        ON dbo.Listings(Price);
    CREATE INDEX IX_Listings_Timestamp    ON dbo.Listings([Timestamp] DESC);
    CREATE INDEX IX_Listings_HomeSection  ON dbo.Listings(HomeSection);
END
GO

-- 2D. Listing photos
IF OBJECT_ID(N'dbo.ListingPhotos', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.ListingPhotos
    (
        Id           INT           IDENTITY(1,1) NOT NULL PRIMARY KEY,
        ListingId    NVARCHAR(64)  NOT NULL,
        PhotoUrl     NVARCHAR(MAX) NOT NULL,
        DisplayOrder INT           NOT NULL CONSTRAINT DF_ListingPhotos_Order DEFAULT (0),
        CreatedAtUtc DATETIME2(3)  NOT NULL CONSTRAINT DF_ListingPhotos_CreatedAt DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT FK_ListingPhotos_Listings FOREIGN KEY (ListingId) REFERENCES dbo.Listings(Id) ON DELETE CASCADE
    );

    CREATE INDEX IX_ListingPhotos_ListingId ON dbo.ListingPhotos(ListingId, DisplayOrder);
END
GO

-- 2E. Wishlist
IF OBJECT_ID(N'dbo.WishlistItems', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.WishlistItems
    (
        Id           INT          IDENTITY(1,1) NOT NULL PRIMARY KEY,
        UserId       NVARCHAR(64) NOT NULL CONSTRAINT DF_Wishlist_UserId DEFAULT (N'bikram-k'),
        ListingId    NVARCHAR(64) NOT NULL,
        CreatedAtUtc DATETIME2(3) NOT NULL CONSTRAINT DF_Wishlist_CreatedAt DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT FK_Wishlist_Listings FOREIGN KEY (ListingId) REFERENCES dbo.Listings(Id) ON DELETE CASCADE,
        CONSTRAINT UQ_Wishlist_User_Listing UNIQUE (UserId, ListingId)
    );
END
GO

-- 2F. Chat threads
IF OBJECT_ID(N'dbo.ChatThreads', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.ChatThreads
    (
        Id           INT            IDENTITY(1,1) NOT NULL PRIMARY KEY,
        UserId       NVARCHAR(64)   NOT NULL CONSTRAINT DF_ChatThreads_UserId DEFAULT (N'bikram-k'),
        ListingId    NVARCHAR(64)   NOT NULL,
        ListingTitle NVARCHAR(160)  NOT NULL,
        ListingPrice DECIMAL(18, 2) NOT NULL,
        ListingImage NVARCHAR(MAX)  NOT NULL,
        SellerName   NVARCHAR(64)   NOT NULL,
        UpdatedAtUtc DATETIME2(3)   NOT NULL CONSTRAINT DF_ChatThreads_UpdatedAt DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT FK_ChatThreads_Listings FOREIGN KEY (ListingId) REFERENCES dbo.Listings(Id) ON DELETE CASCADE,
        CONSTRAINT UQ_ChatThreads_User_Listing UNIQUE (UserId, ListingId)
    );
END
GO

-- 2G. Chat messages
IF OBJECT_ID(N'dbo.ChatMessages', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.ChatMessages
    (
        Id           NVARCHAR(64)   NOT NULL PRIMARY KEY,
        ChatThreadId INT            NOT NULL,
        Sender       NVARCHAR(16)   NOT NULL CONSTRAINT CK_ChatMessages_Sender CHECK (Sender IN (N'buyer', N'seller')),
        [Text]       NVARCHAR(2000) NOT NULL,
        [Time]       NVARCHAR(32)   NOT NULL,
        OfferAmount  DECIMAL(18, 2) NULL,
        CreatedAtUtc DATETIME2(3)   NOT NULL CONSTRAINT DF_ChatMessages_CreatedAt DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT FK_ChatMessages_Thread FOREIGN KEY (ChatThreadId) REFERENCES dbo.ChatThreads(Id) ON DELETE CASCADE
    );

    CREATE INDEX IX_ChatMessages_Thread_Created ON dbo.ChatMessages(ChatThreadId, CreatedAtUtc);
END
GO

-- 2H. User Profiles
IF OBJECT_ID(N'dbo.UserProfiles', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.UserProfiles
    (
        Id           NVARCHAR(64)   NOT NULL PRIMARY KEY,
        Name         NVARCHAR(80)   NOT NULL,
        Email        NVARCHAR(120)  NOT NULL,
        PhoneNumber  NVARCHAR(24)   NOT NULL,
        Location     NVARCHAR(160)  NOT NULL,
        Bio          NVARCHAR(500)  NULL,
        AvatarUrl    NVARCHAR(MAX)  NOT NULL CONSTRAINT DF_UserProfiles_Avatar DEFAULT (N'/assets/user_avatar_default.png'),
        MemberSince  NVARCHAR(64)   NOT NULL CONSTRAINT DF_UserProfiles_MemberSince DEFAULT (N'Member since 2026'),
        IsVerified   BIT            NOT NULL CONSTRAINT DF_UserProfiles_Verified DEFAULT (1),
        IsEliteBuyer BIT            NOT NULL CONSTRAINT DF_UserProfiles_EliteBuyer DEFAULT (1),
        IsEliteSeller BIT           NOT NULL CONSTRAINT DF_UserProfiles_EliteSeller DEFAULT (0),
        UpdatedAtUtc DATETIME2(3)   NOT NULL CONSTRAINT DF_UserProfiles_UpdatedAt DEFAULT (SYSUTCDATETIME())
    );
END
GO

/* ----------------------------------------------------------------------------
   3. SEED DATA (IDEMPOTENT)
   ---------------------------------------------------------------------------- */
IF NOT EXISTS (SELECT 1 FROM dbo.Categories)
BEGIN
    INSERT INTO dbo.Categories
    (
        Id, NavLabel, H1Title, Description, AdsCountLabel, SearchPlaceholder,
        ParentCategoryLabel, SubCategoryHeading, BudgetSectionTitle,
        BudgetMinDefault, BudgetMaxDefault, BrandSectionTitle,
        PromoTitle, PromoSubtitle, PromoCta, PopularSearchesHeading, FooterAboutLabel, DisplayOrder
    )
    VALUES
    (N'cars', N'Cars', N'Used Cars in Bhubaneshwar - Buy & Sell Second Hand Cars',
     N'Find verified second-hand cars, sedans, SUVs, and hatchbacks with transparent history.',
     N'1,240+ Used Cars near Bhubaneshwar', N'Search Maruti Swift, Hyundai Creta, Honda City, SUV...',
     N'Vehicles', N'Cars & Body Types', N'BUDGET', 100000, 2500000, N'BRAND / MAKE',
     N'Selling your car?', N'Get instant bids from verified buyers in your city with 0% commission.',
     N'POST CAR AD FREE', N'Popular Car Searches', N'About Quickx Cars', 1),

    (N'motorcycles', N'Motorcycles', N'Used Bikes & Scooters in Bhubaneshwar',
     N'Explore pre-owned motorcycles, cruisers, sports bikes, and daily commuter scooters.',
     N'890+ Motorcycles & Scooters', N'Search Royal Enfield, Yamaha MT-15, Activa, Pulsar...',
     N'Vehicles', N'Bikes & Scooters', N'BUDGET', 15000, 400000, N'BRAND',
     N'Want to sell your bike?', N'Post your two-wheeler ad in 60 seconds and reach local riders.',
     N'POST BIKE AD FREE', N'Popular Bike Searches', N'About Quickx Bikes', 2),

    (N'phones', N'Mobile Phones', N'Second Hand Mobile Phones & Tablets',
     N'Verified smartphones, iPhones, Android flagships, and accessories with bill & box.',
     N'1,560+ Mobile Phones', N'Search iPhone 16 Pro, Samsung Galaxy, OnePlus, 256GB...',
     N'Electronics', N'Mobile & Tablets', N'BUDGET', 3000, 150000, N'BRAND',
     N'Upgrading your phone?', N'Sell your current smartphone fast to local buyers near you.',
     N'SELL MOBILE FREE', N'Popular Mobile Searches', N'About Quickx Mobiles', 3),

    (N'furniture', N'Furniture', N'Furniture & Home Decor in Bhubaneshwar',
     N'Solid wood beds, L-shape sofas, ergonomic study desks, dining tables, and wardrobes.',
     N'720+ Furniture & Decor Ads', N'Search Sheesham bed, L-shape sofa, study table, wardrobe...',
     N'Home & Living', N'Furniture Types', N'BUDGET', 1000, 80000, N'BRAND / STYLE',
     N'Moving out or upgrading?', N'Sell your sofas, beds, and desks quickly with zero brokerage.',
     N'POST FURNITURE AD', N'Popular Furniture Searches', N'About Quickx Furniture', 4),

    (N'bicycles', N'Bicycles', N'Used Bicycles, MTB & Road Cycles',
     N'Geared MTBs, hybrid road cycles, kids bicycles, and electric cycles.',
     N'310+ Bicycles Available', N'Search Firefox MTB, Hero Sprint, Trek, 21-speed cycle...',
     N'Sports & Mobility', N'Cycle Categories', N'BUDGET', 1500, 60000, N'BRAND',
     N'Outgrown your cycle?', N'List your bicycle for free and connect with riders nearby.',
     N'SELL BICYCLE FREE', N'Popular Cycle Searches', N'About Quickx Cycles', 5),

    (N'appliances', N'Appliances', N'Home & Kitchen Appliances',
     N'Refrigerators, washing machines, split ACs, microwaves, and water purifiers.',
     N'640+ Home Appliances', N'Search LG refrigerator, inverter AC, front load washer...',
     N'Electronics', N'Appliance Types', N'BUDGET', 2000, 75000, N'BRAND',
     N'Spare home appliance?', N'Turn unused refrigerators, ACs, and washers into instant cash.',
     N'POST APPLIANCE AD', N'Popular Appliance Searches', N'About Quickx Appliances', 6),

    (N'electronics', N'Electronics', N'Electronics, Laptops, TVs & Audio',
     N'4K Smart TVs, gaming laptops, DSLR cameras, speakers, and smartwatches.',
     N'980+ Electronics Ads', N'Search Sony 4K TV, MacBook, JBL bass tube, action camera...',
     N'Electronics & Tech', N'Electronics Categories', N'BUDGET', 1500, 200000, N'BRAND',
     N'Selling gadgets?', N'Reach tech enthusiasts locally with verified buyer chats.',
     N'POST ELECTRONICS AD', N'Popular Tech Searches', N'About Quickx Electronics', 7),

    (N'hobbies', N'Hobbies & Sport', N'Books, Musical Instruments & Sports Gear',
     N'Acoustic guitars, cricket kits, gym weights, fiction novels, and collectibles.',
     N'430+ Hobby & Sports Items', N'Search Yamaha guitar, dumbbells, cricket bat, DSLR lens...',
     N'Lifestyle', N'Interests & Gear', N'BUDGET', 500, 50000, N'BRAND',
     N'Pass on your gear?', N'Sell guitars, books, and fitness gear to fellow hobbyists.',
     N'POST HOBBY AD FREE', N'Popular Hobby Searches', N'About Quickx Hobbies', 8),

    (N'fashion', N'Fashion', N'Fashion, Ethnic Wear & Sneakers',
     N'Bridal lehengas, sneakers, watches, jackets, and designer apparel.',
     N'510+ Fashion Ads', N'Search bridal lehenga, Nike sneakers, Casio watch, jacket...',
     N'Lifestyle', N'Fashion Categories', N'BUDGET', 400, 40000, N'BRAND',
     N'Wardrobe refresh?', N'Sell pre-loved designer wear and sneakers in minutes.',
     N'POST FASHION AD', N'Popular Fashion Searches', N'About Quickx Fashion', 9),

    (N'jobs', N'Jobs', N'Jobs in India - Full-Time, Part-Time & Delivery Jobs',
     N'Explore active job vacancies. Direct hiring for delivery executives, banking staff, telecallers, and remote work.',
     N'219+ Active Job Vacancies', N'Find Jobs, Delivery Partners, Telecalling, Banking, IT, WFH...',
     NULL, N'Job Categories', N'SALARY / BUDGET', 8000, 80000, NULL,
     N'Employers are hiring!', N'Post your job vacancy today and connect directly with thousands of verified local candidates.',
     N'POST A JOB FREE', N'Popular Job Searches', N'About Quickx Jobs', 10),

    (N'pets', N'Pets', N'Pets, Dogs & Pet Care Accessories - Buy, Adopt & Accessories',
     N'Find healthy vaccinated puppies, trained dogs, Persian cats, aquariums, and pet food from verified owners.',
     N'740+ Pets & Accessories Ads', N'Find Dogs, Puppies, Pet Food, Aquariums, Cats, Birds...',
     N'Pets & Animals', N'Dogs & Pets', N'BUDGET', 499, 35000, N'PET / DOG BREED',
     N'Pet lovers are waiting...', N'Looking for a loving home for puppies or rehoming your pet? Post your pet ad today with zero brokerage.',
     N'POST PET AD FREE', N'Popular Pet Searches', N'About Quickx Pets', 11),

    (N'ev-autos', N'EV Autos', N'Electric Auto Rickshaws & E-Rickshaws - Buy Used & New EV Autos',
     N'Explore certified electric passenger auto rickshaws, e-rickshaws, e-loaders, and lithium-ion commercial 3-wheelers.',
     N'420+ EV Auto Rickshaw Ads', N'Find Mahindra Treo, Bajaj RE EV, Piaggio Ape E-City, Battery...',
     N'Commercial Vehicles', N'Auto Rickshaws', N'BUDGET', 45000, 350000, N'BRAND / MAKE',
     N'Selling your EV Auto or E-Rickshaw?', N'Connect with thousands of commercial drivers and fleet operators with 0% brokerage.',
     N'POST EV AD FREE', N'Popular EV Auto Searches', N'About Quickx EV Autos', 12),

    (N'rent-vehicle', N'Rent-Vehicle', N'Commercial & Private Vehicles for Rent - Rent Buses, Cars & Autos',
     N'Find affordable self-drive and chauffeur-driven buses, tempo travellers, luxury cars, and commercial autos for rent.',
     N'580+ Rent-Vehicle Ads', N'Find Buses, Tempo Travellers, Self-Drive Cars, Autos, Loaders...',
     N'Vehicles', N'Rent-Vehicle Fleet', N'RENTAL FARE (' + NCHAR(8377) + N')', 300, 45000, N'POPULAR MODELS & FLEET',
     N'Own a Fleet of Buses, Cars, or Autos?', N'List your commercial & private rental fleet and connect with tourists, corporates, and commuters.',
     N'POST RENTAL AD FREE', N'Popular Rental Searches', N'About Quickx Rentals', 13),

    (N'rooms', N'Rooms & Plots', N'Rooms, PG Hostels, Rented Flats & Plots',
     N'Verified 1BHK/2BHK flats for rent, PG hostels near colleges, and residential plots.',
     N'650+ Real Estate Ads', N'Search 2BHK rent, girls PG, residential plot, gated society...',
     N'Property', N'Property Types', N'BUDGET / RENT', 3000, 5000000, N'LOCALITY / SOCIETY',
     N'Property to rent or sell?', N'Connect directly with tenants and buyers with zero brokerage.',
     N'POST PROPERTY FREE', N'Popular Property Searches', N'About Quickx Property', 14);
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Locations)
BEGIN
    INSERT INTO dbo.Locations (StateName, CityName, DisplayLocation, AreaName, DefaultAdCount, IsPopular)
    VALUES
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Patia', 412, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Saheed Nagar', 218, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Nayapalli', 174, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Jaydev Vihar', 132, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Cuttack Road', 98, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Khandagiri', 84, 1),
    (N'Uttar Pradesh', N'Kanpur Cantonment', N'Kanpur, Uttar Pradesh', N'Kidwai Nagar', 64, 1),
    (N'Uttar Pradesh', N'Kanpur Cantonment', N'Kanpur, Uttar Pradesh', N'Civil Lines', 52, 1),
    (N'Uttar Pradesh', N'Kanpur Cantonment', N'Kanpur, Uttar Pradesh', N'Shukla Ganj', 38, 1),
    (N'Uttar Pradesh', N'Kanpur Cantonment', N'Kanpur, Uttar Pradesh', N'Lal Bangla', 29, 1),
    (N'Uttar Pradesh', N'Kanpur Cantonment', N'Kanpur, Uttar Pradesh', N'Shyam Nagar', 22, 1),
    (N'Uttar Pradesh', N'Kanpur Cantonment', N'Kanpur, Uttar Pradesh', N'Jajmau', 14, 1),
    (N'Odisha', N'Cuttack', N'Cuttack, Odisha', N'Badambadi', 45, 0),
    (N'Maharashtra', N'Mumbai', N'Mumbai, Maharashtra', N'Andheri West', 180, 1),
    (N'Maharashtra', N'Pune', N'Pune, Maharashtra', N'Hinjewadi', 140, 1),
    (N'West Bengal', N'Kolkata', N'Kolkata, West Bengal', N'Salt Lake', 160, 1);
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Listings)
BEGIN
    INSERT INTO dbo.Listings
    (
        Id, Title, Price, PriceSuffix, SalaryRangeText, SalaryPeriod, JobType, RecruiterStatus,
        GenderFit, Size, PopularInterest, Owners, PetType, PetAgeGroup, PetHealth,
        VehicleType, BatteryType, VerificationPermits, RentalDuration, TransmissionFuel, SeatingCapacity,
        CategoryPage, SubCategory, Brand, [Year], FuelType, Transmission, Storage, [Condition],
        Material, EngineCC, KmsDriven, CycleType, EnergyRating, Connectivity,
        SpecsLine, Location, Area, City, DateLabel, [Timestamp], Featured, VerifiedUser, ShowCallIcon,
        Image, PhotosJson, Description, SellerName, SellerSince, HomeSection
    )
    VALUES
    (N'car-1', N'Maruti Suzuki Swift VXi Manual (Mint Condition)', 580000, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, N'1st', NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'cars', N'Hatchbacks & Sedans', N'Maruti Suzuki', 2023, N'Petrol', N'Manual', NULL, N'Like New / Mint',
     NULL, NULL, N'32,000 km', NULL, NULL, NULL,
     N'2023 ' + NCHAR(183) + N' 32,000 km ' + NCHAR(183) + N' Petrol ' + NCHAR(183) + N' Manual', N'SAHEED NAGAR, BHUBANESHWAR', N'Saheed Nagar', N'Bhubaneshwar, Odisha',
     N'2 DAYS AGO', 20261113, 1, 0, 0,
     N'/assets/images/car_white_hatchback_1794766452172.jpg',
     N'["/assets/images/car_white_hatchback_1794766452172.jpg"]',
     N'Single-owner 2023 Maruti Suzuki Swift VXi Petrol Manual driven 32,000 km with complete authorized service history.',
     N'Amitav Mohanty', N'Member since 2020', N'vehicles'),

    (N'car-2', N'Hyundai Creta SX(O) 1.5 Diesel Automatic', 1420000, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, N'1st', NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'cars', N'SUVs & Crossovers', N'Hyundai', 2022, N'Diesel', N'Automatic', NULL, N'Showroom Condition',
     NULL, NULL, N'28,400 km', NULL, NULL, NULL,
     N'2022 ' + NCHAR(183) + N' 28,400 km ' + NCHAR(183) + N' Diesel ' + NCHAR(183) + N' Automatic', N'PATIA, BHUBANESHWAR', N'Patia', N'Bhubaneshwar, Odisha',
     N'TODAY', 20261115, 0, 1, 0,
     N'/assets/images/car_black_suv_1794766454034.jpg',
     N'["/assets/images/car_black_suv_1794766454034.jpg"]',
     N'Top-end Hyundai Creta SX(O) Diesel Automatic with panoramic sunroof, ventilated seats, and Bose audio.',
     N'Debashish Rout', N'Member since 2019', N'vehicles'),

    (N'moto-1', N'Royal Enfield Classic 350 Signals Marsh Grey ABS', 165000, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'motorcycles', N'Motorcycles & Scooters', N'Royal Enfield', 2023, NULL, NULL, NULL, N'Like New / Mint',
     NULL, N'350cc & Above', N'9,200 km', NULL, NULL, NULL,
     N'2023 ' + NCHAR(183) + N' 9,200 km ' + NCHAR(183) + N' Dual Channel ABS', N'NAYAPALLI, BHUBANESHWAR', N'Nayapalli', N'Bhubaneshwar, Odisha',
     N'TODAY', 20261115, 1, 0, 0,
     N'/assets/images/moto_classic_cruiser_1794766456999.jpg',
     N'["/assets/images/moto_classic_cruiser_1794766456999.jpg"]',
     N'Showroom condition J-series Classic 350 Signals edition with sump guard and backrest.',
     N'Subrat Jena', N'Member since 2021', N'vehicles'),

    (N'phone-1', N'iPhone 16 Pro Desert Titanium 256 GB (Indian Unit, Box & Bill)', 81000, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'phones', N'Mobile Phones', N'Apple', 2024, NULL, NULL, N'256 GB', N'Like New / Flawless',
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'256 GB ' + NCHAR(183) + N' 98% Battery Health ' + NCHAR(183) + N' Indian Unit', N'SAHEED NAGAR, BHUBANESHWAR', N'Saheed Nagar', N'Bhubaneshwar, Odisha',
     N'3 DAYS AGO', 20261112, 1, 0, 0,
     N'/assets/images/phone_flagship_titanium_1794766454234.jpg',
     N'["/assets/images/phone_flagship_titanium_1794766454234.jpg"]',
     N'Flawless iPhone 16 Pro Desert Titanium 256GB with original USB-C cable, box, and GST invoice.',
     N'Pratik Patnaik', N'Member since 2020', N'electronics'),

    (N'furn-1', N'6-Seater Royal Velvet L-Shape Sofa with 4 Complimentary Cushions', 18000, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'furniture', N'Sofa & Dining', N'Urban Ladder', NULL, NULL, NULL, NULL, N'Like New / Mint',
     N'Velvet & Foam', NULL, NULL, NULL, NULL, NULL,
     N'High Density 40D Foam ' + NCHAR(183) + N' Teak Frame', N'NAYAPALLI, BHUBANESHWAR', N'Nayapalli', N'Bhubaneshwar, Odisha',
     N'YESTERDAY', 20261114, 1, 0, 0,
     N'/assets/images/furniture_velvet_sofa_1794766454425.jpg',
     N'["/assets/images/furniture_velvet_sofa_1794766454425.jpg"]',
     N'Plush L-shape sofa upholstered in stain-resistant royal beige velvet on solid teak frame.',
     N'Ananya Das', N'Member since 2021', N'furniture'),

    (N'cyc-1', N'Firefox Bad Attitude 29T 21-Speed Shimano MTB', 13500, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'bicycles', N'MTB & Geared Cycles', N'Firefox', 2023, NULL, NULL, NULL, N'Like New / Mint',
     NULL, NULL, NULL, N'Mountain Bike (MTB)', NULL, NULL,
     N'29 Inch ' + NCHAR(183) + N' Dual Disc Brakes ' + NCHAR(183) + N' Alloy Frame', N'PATIA, BHUBANESHWAR', N'Patia', N'Bhubaneshwar, Odisha',
     N'TODAY', 20261115, 0, 0, 0,
     N'/assets/images/cycle_mountain_road_1794766457179.jpg',
     N'["/assets/images/cycle_mountain_road_1794766457179.jpg"]',
     N'Lightly ridden 21-speed Shimano Altus MTB with front suspension lockout and bottle cage.',
     N'Rohan Mishra', N'Member since 2022', NULL),

    (N'app-1', N'LG 322L 3-Star Smart Inverter Frost-Free Double Door Refrigerator', 21500, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'appliances', N'Refrigerators', N'LG', 2023, NULL, NULL, NULL, N'Like New / Mint',
     NULL, NULL, NULL, NULL, N'3 Star', NULL,
     N'322 Litres ' + NCHAR(183) + N' Convertible ' + NCHAR(183) + N' Door Cooling+', N'JAYDEV VIHAR, BHUBANESHWAR', N'Jaydev Vihar', N'Bhubaneshwar, Odisha',
     N'TODAY', 20261115, 0, 0, 0,
     N'/assets/images/appliance_fridge_washer_1794766456978.jpg',
     N'["/assets/images/appliance_fridge_washer_1794766456978.jpg"]',
     N'Convertible LG double door refrigerator under compressor warranty with original bill.',
     N'Swati Panda', N'Member since 2021', NULL),

    (N'elec-1', N'Sony Bravia 55-inch 4K Ultra HD Google Smart TV', 38999, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'electronics', N'Smart TVs & Streaming', N'Sony', 2023, NULL, NULL, NULL, N'Like New / Mint',
     NULL, NULL, NULL, NULL, NULL, N'Wi-Fi & HDMI',
     N'55 Inch 4K HDR ' + NCHAR(183) + N' Dolby Atmos ' + NCHAR(183) + N' Google TV', N'SAHEED NAGAR, BHUBANESHWAR', N'Saheed Nagar', N'Bhubaneshwar, Odisha',
     N'YESTERDAY', 20261114, 0, 0, 0,
     N'/assets/images/electronics_drone_watch_tv_1794766456875.jpg',
     N'["/assets/images/electronics_drone_watch_tv_1794766456875.jpg"]',
     N'Crystal clear Sony Bravia 4K Google TV with wall mount, voice remote, and zero dead pixels.',
     N'Siddharth Ray', N'Member since 2020', N'electronics'),

    (N'hob-1', N'Yamaha F310 Acoustic Guitar with Padded Gig Bag & Tuner', 7500, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, N'Musical', NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'hobbies', N'Musical Instruments', N'Yamaha', NULL, NULL, NULL, NULL, N'Like New / Mint',
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'Musical Instruments ' + NCHAR(183) + N' Guitars ' + NCHAR(183) + N' Rosewood', N'PATIA, BHUBANESHWAR', N'Patia', N'Bhubaneshwar, Odisha',
     N'YESTERDAY', 20261114, 1, 0, 0,
     N'/assets/images/hobby_guitar_music_1794768950335.jpg',
     N'["/assets/images/hobby_guitar_music_1794768950335.jpg"]',
     N'Yamaha F310 spruce top acoustic guitar with low action, fresh strings, tuner, and padded bag.',
     N'Saurav Mishra', N'Member since 2021', NULL),

    (N'fash-1', N'Pure Silk Bridal Lehenga with Zardozi Dupatta (Worn Once)', 14500, NULL, NULL, NULL, NULL, NULL,
     N'Women', N'Free Size', NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'fashion', N'Designer & Bridal Wear', N'Manyavar', NULL, NULL, NULL, NULL, N'Like New / Mint',
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'Bridal Wear ' + NCHAR(183) + N' Pure Silk ' + NCHAR(183) + N' Free Size', N'PATIA, BHUBANESHWAR', N'Patia', N'Bhubaneshwar, Odisha',
     N'YESTERDAY', 20261114, 1, 0, 0,
     N'/assets/images/fashion_ethnic_bridal_1794768948694.jpg',
     N'["/assets/images/fashion_ethnic_bridal_1794768948694.jpg"]',
     N'Handcrafted pure silk bridal lehenga with intricate zari embroidery and dry-cleaned bag.',
     N'Ankita Patnaik', N'Member since 2021', NULL),

    (N'job-1', N'Delivery Partner Job | Swiggy & Blinkit Instant Onboarding', 35000, NULL, N'' + NCHAR(8377) + N' 35,000 - 40,000', N'Monthly', N'Full-Time', N'Verified Recruiter',
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'jobs', N'Delivery Partners & Drivers', NULL, NULL, NULL, NULL, NULL, N'Urgent Hiring',
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'Full-Time ' + NCHAR(183) + N' Zero Registration Fee ' + NCHAR(183) + N' Weekly Payouts', N'PATIA, BHUBANESHWAR', N'Patia', N'Bhubaneshwar, Odisha',
     N'TODAY', 20261115, 1, 0, 1,
     N'/assets/images/job_delivery_rider_1794768948665.jpg',
     N'["/assets/images/job_delivery_rider_1794768948665.jpg"]',
     N'Immediate openings for Delivery Partners with joining bonus up to ' + NCHAR(8377) + N'5,000 and insurance.',
     N'QuickHire Logistics', N'Verified Recruiter', NULL),

    (N'pet-1', N'KCI Certified Golden Retriever Male Puppy (Vaccinated & Dewormed)', 14500, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, N'Dogs & Pups', N'Puppy (0 - 3 Months)', N'Fully Vaccinated',
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'pets', N'Dogs & Puppies', N'Golden Retriever', NULL, NULL, NULL, NULL, N'Healthy & Active',
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'Dogs & Puppies ' + NCHAR(183) + N' Golden Retriever ' + NCHAR(183) + N' 45 Days Old', N'PATIA, BHUBANESHWAR', N'Patia', N'Bhubaneshwar, Odisha',
     N'YESTERDAY', 20261114, 1, 0, 0,
     N'/assets/images/pet_golden_puppy_1794834611358.jpg',
     N'["/assets/images/pet_golden_puppy_1794834611358.jpg"]',
     N'45-day-old Golden Retriever male puppy with DHPPi vaccine completed and KCI papers ready.',
     N'Paws & Care Bhubaneshwar', N'Member since 2021', NULL),

    (N'ev-1', N'Mahindra Treo Electric Auto Rickshaw (Under Warranty, Single Owner)', 195000, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     N'Passenger E-Auto', N'Lithium-ion (Swappable / Fixed)', N'Single Owner', NULL, NULL, NULL,
     N'ev-autos', N'Passenger EV Auto (3+1 / 4+1)', N'Mahindra Electric (Treo / Zor)', 2023, NULL, NULL, NULL, N'Under Warranty',
     NULL, NULL, N'10,000 km - 30,000 km', NULL, NULL, NULL,
     N'2023 ' + NCHAR(183) + N' 14,200 km ' + NCHAR(183) + N' Li-ion 7.37 kWh ' + NCHAR(183) + N' 130 km Range', N'PATIA, BHUBANESHWAR', N'Patia', N'Bhubaneshwar, Odisha',
     N'TODAY', 20261115, 1, 0, 0,
     N'/assets/images/ev_passenger_auto_1794835431980.jpg',
     N'["/assets/images/ev_passenger_auto_1794835431980.jpg"]',
     N'Single-owner 2023 Mahindra Treo Plus electric passenger auto with OEM warranty and fast home charger.',
     N'Ramesh Swain', N'Member since 2021', NULL),

    (N'rent-1', N'Force Urbania Luxury 17-Seater Tempo Traveller (With Driver)', 4500, N'/ day', NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, N'All India Tourist Permit (AITP)', N'With Driver', N'Diesel', N'17-Seater Luxury',
     N'rent-vehicle', N'Rent-BUSES', N'Force Urbania / Traveller', 2023, NULL, NULL, NULL, N'Sanitized & Ready',
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'2023 ' + NCHAR(183) + N' AC Pushback ' + NCHAR(183) + N' All Odisha Permit ' + NCHAR(183) + N' Music & USB', N'SAHEED NAGAR, BHUBANESHWAR', N'Saheed Nagar', N'Bhubaneshwar, Odisha',
     N'TODAY', 20261115, 1, 0, 0,
     N'/assets/images/rent_tempo_traveller_1794844182905.jpg',
     N'["/assets/images/rent_tempo_traveller_1794844182905.jpg"]',
     N'2023 Force Urbania 17-seater luxury AC tempo traveller with reclining pushback seats and uniformed chauffeur.',
     N'Kalinga Fleet Tours', N'Verified Fleet Operator', NULL),

    (N'rent-2', N'Volvo B11R 53-Seater Multi-Axle Luxury Tourist Coach Bus', 18000, N'/ day', NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, N'All India Tourist Permit (AITP)', N'Outstation & Tour', N'Diesel', N'53-Seater AC Coach',
     N'rent-vehicle', N'Rent-BUSES', N'Volvo 9600 AC Multi-Axle Bus', 2023, NULL, NULL, NULL, N'Showroom Fleet',
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'Corporate & Pilgrimage ' + NCHAR(183) + N' Long Route Tours ' + NCHAR(183) + N' AITP Permit', N'CUTTACK ROAD, BHUBANESHWAR', N'Cuttack Road', N'Bhubaneshwar, Odisha',
     N'YESTERDAY', 20261114, 1, 0, 0,
     N'/assets/images/rent_luxury_coach_bus_1794844181739.jpg',
     N'["/assets/images/rent_luxury_coach_bus_1794844181739.jpg"]',
     N'Volvo multi-axle 53-seater semi-sleeper AC coach ideal for corporate tours and destination weddings.',
     N'Utkal Travels & Coaches', N'Verified Fleet Operator', NULL),

    (N'rent-5', N'Toyota Innova Crysta 2.4 ZX (Self-Drive & Chauffeur Available)', 2800, N'/ day', NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, N'Self-Drive Certified / Fastag OK', N'Self-Drive', N'Diesel', N'7-Seater Captain Seats',
     N'rent-vehicle', N'Rent-CARS', N'Toyota Innova Crysta / Hycross', 2024, NULL, NULL, NULL, N'Sanitized & Ready',
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'2024 ' + NCHAR(183) + N' Diesel Automatic ' + NCHAR(183) + N' Clean Interiors ' + NCHAR(183) + N' Zero Deposit', N'PATIA, BHUBANESHWAR', N'Patia', N'Bhubaneshwar, Odisha',
     N'TODAY', 20261115, 0, 1, 0,
     N'/assets/images/rent_suv_innova_crysta_1794844182225.jpg',
     N'["/assets/images/rent_suv_innova_crysta_1794844182225.jpg"]',
     N'2024 Toyota Innova Crysta 2.4 ZX 7-seater MPV with captain seats, active Fastag, and commercial insurance.',
     N'DriveEasy Rentals', N'Verified Fleet Operator', NULL),

    (N'rent-9', N'Bajaj Maxima Z Passenger Auto Rickshaw (Daily & Monthly Lease)', 450, N'/ day', NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, N'Commercial Yellow Plate', N'Monthly / Lease', N'CNG/EV', N'3+1 Commercial Auto',
     N'rent-vehicle', N'Rent-AUTOS', N'Bajaj Maxima / Compact Auto', 2022, NULL, NULL, NULL, N'Permit & Fitness Ready',
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'2022 ' + NCHAR(183) + N' CNG / LPG ' + NCHAR(183) + N' Commercial Fitness & Yellow Plate', N'CUTTACK ROAD, BHUBANESHWAR', N'Cuttack Road', N'Bhubaneshwar, Odisha',
     N'2 DAYS AGO', 20261113, 0, 0, 0,
     N'/assets/images/rent_cng_passenger_auto_1794844183937.jpg',
     N'["/assets/images/rent_cng_passenger_auto_1794844183937.jpg"]',
     N'Bajaj Maxima Z CNG commercial passenger auto available on daily or monthly lease for licensed drivers.',
     N'Sahoo Auto Fleet', N'Member since 2020', NULL),

    (N'room-1', N'2BHK / 1BHK AVAILABLE RENT IN GATED SOCIETY', 24000, N'/ mo', NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL, NULL,
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'rooms', N'Apartments & Flats for Rent', N'Gated Society', NULL, NULL, NULL, NULL, N'Ready to Move',
     NULL, NULL, NULL, NULL, NULL, NULL,
     N'Gated Society ' + NCHAR(183) + N' 24x7 Security ' + NCHAR(183) + N' Lift & Power Backup', N'SAHEED NAGAR, BHUBANESHWAR', N'Saheed Nagar', N'Bhubaneshwar, Odisha',
     N'TODAY', 20261115, 0, 0, 0,
     N'/assets/images/realestate_apartment_plot_1794766457816.jpg',
     N'["/assets/images/realestate_apartment_plot_1794766457816.jpg"]',
     N'Spacious sunlit 2BHK apartment in a gated community with covered car parking and 24x7 security.',
     N'Surya Residency', N'Member since 2020', N'rooms');

    INSERT INTO dbo.ListingPhotos (ListingId, PhotoUrl, DisplayOrder)
    SELECT Id, Image, 0 FROM dbo.Listings;
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.WishlistItems WHERE UserId = N'bikram-k')
BEGIN
    INSERT INTO dbo.WishlistItems (UserId, ListingId)
    VALUES (N'bikram-k', N'car-1'), (N'bikram-k', N'phone-1');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.ChatThreads WHERE UserId = N'bikram-k' AND ListingId = N'car-1')
BEGIN
    DECLARE @SeedThreadId INT;

    INSERT INTO dbo.ChatThreads (UserId, ListingId, ListingTitle, ListingPrice, ListingImage, SellerName)
    VALUES (
        N'bikram-k',
        N'car-1',
        N'Maruti Suzuki Swift VXi Manual (Mint Condition)',
        580000,
        N'/assets/images/car_white_hatchback_1794766452172.jpg',
        N'Amitav Mohanty'
    );
    SET @SeedThreadId = SCOPE_IDENTITY();

    INSERT INTO dbo.ChatMessages (Id, ChatThreadId, Sender, [Text], [Time], OfferAmount)
    VALUES (
        N'm1',
        @SeedThreadId,
        N'seller',
        N'Hello! The Maruti Swift VXi is available for inspection in Saheed Nagar today.',
        N'10:05 AM',
        NULL
    );
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.UserProfiles WHERE Id = N'bikram-k')
BEGIN
    INSERT INTO dbo.UserProfiles
    (
        Id, Name, Email, PhoneNumber, Location, Bio, AvatarUrl, MemberSince, IsVerified, IsEliteBuyer, IsEliteSeller, UpdatedAtUtc
    )
    VALUES
    (
        N'bikram-k',
        N'Yash K.',
        N'yash.quickx@example.com',
        N'+91 98765 43210',
        N'Bhubaneshwar, Odisha',
        N'Active seller & buyer across electronics, cars & rentals on Quickx India.',
        N'/assets/user_avatar_default.png',
        N'Member since 2026',
        1, 1, 0,
        SYSUTCDATETIME()
    );
END
GO

/* ============================================================================
   4. STORED PROCEDURES (SSMS ERROR-FREE & BINDING READY)
   ============================================================================ */

-- 4A. Paged search with multi-facet filters
CREATE OR ALTER PROCEDURE dbo.usp_Listings_Search
    @CategoryPage           NVARCHAR(32)   = NULL,
    @SubCategory            NVARCHAR(80)   = NULL,
    @City                   NVARCHAR(80)   = NULL,
    @Area                   NVARCHAR(64)   = NULL,
    @Query                  NVARCHAR(200)  = NULL,
    @MinBudget              DECIMAL(18, 2) = NULL,
    @MaxBudget              DECIMAL(18, 2) = NULL,
    @MinYear                INT            = NULL,
    @MaxYear                INT            = NULL,
    @BrandsCsv              NVARCHAR(MAX)  = NULL,
    @FuelTypeCsv            NVARCHAR(MAX)  = NULL,
    @TransmissionCsv        NVARCHAR(MAX)  = NULL,
    @StorageCsv             NVARCHAR(MAX)  = NULL,
    @ConditionCsv           NVARCHAR(MAX)  = NULL,
    @MaterialCsv            NVARCHAR(MAX)  = NULL,
    @FurnitureTypeCsv       NVARCHAR(MAX)  = NULL,
    @EngineCCCsv            NVARCHAR(MAX)  = NULL,
    @DriveTypeCsv           NVARCHAR(MAX)  = NULL,
    @KmsDrivenCsv           NVARCHAR(MAX)  = NULL,
    @CycleTypeCsv           NVARCHAR(MAX)  = NULL,
    @WheelSizeCsv           NVARCHAR(MAX)  = NULL,
    @ApplianceTypeCsv       NVARCHAR(MAX)  = NULL,
    @CapacityCsv            NVARCHAR(MAX)  = NULL,
    @EnergyRatingCsv        NVARCHAR(MAX)  = NULL,
    @DeviceTypeCsv          NVARCHAR(MAX)  = NULL,
    @ConnectivityCsv        NVARCHAR(MAX)  = NULL,
    @SalaryPeriodCsv        NVARCHAR(MAX)  = NULL,
    @JobTypeCsv             NVARCHAR(MAX)  = NULL,
    @RecruiterStatusCsv     NVARCHAR(MAX)  = NULL,
    @GenderFitCsv           NVARCHAR(MAX)  = NULL,
    @SizeCsv                NVARCHAR(MAX)  = NULL,
    @PopularInterestCsv     NVARCHAR(MAX)  = NULL,
    @ItemTypeCsv            NVARCHAR(MAX)  = NULL,
    @OwnersCsv              NVARCHAR(MAX)  = NULL,
    @PetTypeCsv             NVARCHAR(MAX)  = NULL,
    @PetAgeGroupCsv         NVARCHAR(MAX)  = NULL,
    @PetHealthCsv           NVARCHAR(MAX)  = NULL,
    @VehicleTypeCsv         NVARCHAR(MAX)  = NULL,
    @BatteryTypeCsv         NVARCHAR(MAX)  = NULL,
    @VerificationPermitsCsv NVARCHAR(MAX)  = NULL,
    @RentalDurationCsv      NVARCHAR(MAX)  = NULL,
    @TransmissionFuelCsv    NVARCHAR(MAX)  = NULL,
    @SortBy                 NVARCHAR(24)   = N'date_desc',
    @Page                   INT            = 1,
    @PageSize               INT            = 24
AS
BEGIN
    SET NOCOUNT ON;

    IF @Page IS NULL OR @Page < 1 SET @Page = 1;
    IF @PageSize IS NULL OR @PageSize < 1 SET @PageSize = 24;
    IF @PageSize > 100 SET @PageSize = 100;

    DECLARE @Offset INT = (@Page - 1) * @PageSize;
    DECLARE @Term NVARCHAR(204) = NULLIF(LTRIM(RTRIM(@Query)), N'');
    IF @Term IS NOT NULL SET @Term = N'%' + @Term + N'%';

    DECLARE @CityTerm NVARCHAR(84) = NULLIF(LTRIM(RTRIM(@City)), N'');
    IF @CityTerm IS NOT NULL SET @CityTerm = N'%' + @CityTerm + N'%';

    IF OBJECT_ID(N'tempdb..#MatchedListings') IS NOT NULL DROP TABLE #MatchedListings;

    SELECT l.*
    INTO #MatchedListings
    FROM dbo.Listings l
    WHERE
        (@CategoryPage IS NULL OR LTRIM(RTRIM(@CategoryPage)) = N'' OR LOWER(LTRIM(RTRIM(@CategoryPage))) = N'all' OR LOWER(l.CategoryPage) = LOWER(LTRIM(RTRIM(@CategoryPage))))
        AND (@SubCategory IS NULL OR LTRIM(RTRIM(@SubCategory)) = N'' OR LOWER(LTRIM(RTRIM(@SubCategory))) = N'all' OR l.SubCategory = LTRIM(RTRIM(@SubCategory)))
        AND (@CityTerm IS NULL OR l.City LIKE @CityTerm OR l.Location LIKE @CityTerm)
        AND (@Area IS NULL OR LTRIM(RTRIM(@Area)) = N'' OR LOWER(LTRIM(RTRIM(@Area))) = N'all' OR l.Area = LTRIM(RTRIM(@Area)))
        AND (@MinBudget IS NULL OR l.Price >= @MinBudget)
        AND (@MaxBudget IS NULL OR l.Price <= @MaxBudget)
        AND (@MinYear IS NULL OR (l.[Year] IS NOT NULL AND l.[Year] >= @MinYear))
        AND (@MaxYear IS NULL OR (l.[Year] IS NOT NULL AND l.[Year] <= @MaxYear))
        AND (@BrandsCsv IS NULL OR LTRIM(RTRIM(@BrandsCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@BrandsCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.Brand))
        AND (@FuelTypeCsv IS NULL OR LTRIM(RTRIM(@FuelTypeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@FuelTypeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.FuelType))
        AND (@TransmissionCsv IS NULL OR LTRIM(RTRIM(@TransmissionCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@TransmissionCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.Transmission))
        AND (@StorageCsv IS NULL OR LTRIM(RTRIM(@StorageCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@StorageCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.Storage))
        AND (@ConditionCsv IS NULL OR LTRIM(RTRIM(@ConditionCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@ConditionCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.[Condition]))
        AND (@MaterialCsv IS NULL OR LTRIM(RTRIM(@MaterialCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@MaterialCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.Material))
        AND (@FurnitureTypeCsv IS NULL OR LTRIM(RTRIM(@FurnitureTypeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@FurnitureTypeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.FurnitureType))
        AND (@EngineCCCsv IS NULL OR LTRIM(RTRIM(@EngineCCCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@EngineCCCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.EngineCC))
        AND (@DriveTypeCsv IS NULL OR LTRIM(RTRIM(@DriveTypeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@DriveTypeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.DriveType))
        AND (@KmsDrivenCsv IS NULL OR LTRIM(RTRIM(@KmsDrivenCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@KmsDrivenCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.KmsDriven))
        AND (@CycleTypeCsv IS NULL OR LTRIM(RTRIM(@CycleTypeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@CycleTypeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.CycleType))
        AND (@WheelSizeCsv IS NULL OR LTRIM(RTRIM(@WheelSizeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@WheelSizeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.WheelSize))
        AND (@ApplianceTypeCsv IS NULL OR LTRIM(RTRIM(@ApplianceTypeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@ApplianceTypeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.ApplianceType))
        AND (@CapacityCsv IS NULL OR LTRIM(RTRIM(@CapacityCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@CapacityCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.Capacity))
        AND (@EnergyRatingCsv IS NULL OR LTRIM(RTRIM(@EnergyRatingCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@EnergyRatingCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.EnergyRating))
        AND (@DeviceTypeCsv IS NULL OR LTRIM(RTRIM(@DeviceTypeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@DeviceTypeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.DeviceType))
        AND (@ConnectivityCsv IS NULL OR LTRIM(RTRIM(@ConnectivityCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@ConnectivityCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.Connectivity))
        AND (@SalaryPeriodCsv IS NULL OR LTRIM(RTRIM(@SalaryPeriodCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@SalaryPeriodCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.SalaryPeriod))
        AND (@JobTypeCsv IS NULL OR LTRIM(RTRIM(@JobTypeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@JobTypeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.JobType))
        AND (@RecruiterStatusCsv IS NULL OR LTRIM(RTRIM(@RecruiterStatusCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@RecruiterStatusCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.RecruiterStatus))
        AND (@GenderFitCsv IS NULL OR LTRIM(RTRIM(@GenderFitCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@GenderFitCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.GenderFit))
        AND (@SizeCsv IS NULL OR LTRIM(RTRIM(@SizeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@SizeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.Size))
        AND (@PopularInterestCsv IS NULL OR LTRIM(RTRIM(@PopularInterestCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@PopularInterestCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.PopularInterest))
        AND (@ItemTypeCsv IS NULL OR LTRIM(RTRIM(@ItemTypeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@ItemTypeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.ItemType))
        AND (@OwnersCsv IS NULL OR LTRIM(RTRIM(@OwnersCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@OwnersCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.Owners))
        AND (@PetTypeCsv IS NULL OR LTRIM(RTRIM(@PetTypeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@PetTypeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.PetType))
        AND (@PetAgeGroupCsv IS NULL OR LTRIM(RTRIM(@PetAgeGroupCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@PetAgeGroupCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.PetAgeGroup))
        AND (@PetHealthCsv IS NULL OR LTRIM(RTRIM(@PetHealthCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@PetHealthCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.PetHealth))
        AND (@VehicleTypeCsv IS NULL OR LTRIM(RTRIM(@VehicleTypeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@VehicleTypeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.VehicleType))
        AND (@BatteryTypeCsv IS NULL OR LTRIM(RTRIM(@BatteryTypeCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@BatteryTypeCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.BatteryType))
        AND (@VerificationPermitsCsv IS NULL OR LTRIM(RTRIM(@VerificationPermitsCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@VerificationPermitsCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.VerificationPermits))
        AND (@RentalDurationCsv IS NULL OR LTRIM(RTRIM(@RentalDurationCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@RentalDurationCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.RentalDuration))
        AND (@TransmissionFuelCsv IS NULL OR LTRIM(RTRIM(@TransmissionFuelCsv)) = N'' OR EXISTS (SELECT 1 FROM STRING_SPLIT(@TransmissionFuelCsv, N',') s WHERE LTRIM(RTRIM(s.value)) = l.TransmissionFuel))
        AND (@Term IS NULL OR (
               l.Title LIKE @Term
            OR ISNULL(l.Brand, N'') LIKE @Term
            OR l.SubCategory LIKE @Term
            OR l.CategoryPage LIKE @Term
            OR ISNULL(l.SpecsLine, N'') LIKE @Term
            OR l.Location LIKE @Term
            OR l.Description LIKE @Term
        ));

    -- Result set 1: paged items
    SELECT *
    FROM #MatchedListings
    ORDER BY
        CASE WHEN @SortBy = N'price_asc'  THEN Price END ASC,
        CASE WHEN @SortBy = N'price_desc' THEN Price END DESC,
        [Timestamp] DESC,
        Id ASC
    OFFSET @Offset ROWS FETCH NEXT @PageSize ROWS ONLY;

    -- Result set 2: total match count
    SELECT COUNT(1) AS TotalCount FROM #MatchedListings;

    -- Result set 3: live category counts
    SELECT CategoryPage, COUNT(1) AS ListingCount
    FROM dbo.Listings
    GROUP BY CategoryPage;

    DROP TABLE #MatchedListings;
END
GO

-- 4B. Home page sections
CREATE OR ALTER PROCEDURE dbo.usp_Listings_GetHomeSections
AS
BEGIN
    SET NOCOUNT ON;

    -- Section 1: Electronics (Top 4)
    SELECT TOP (4) * FROM dbo.Listings WHERE HomeSection = N'electronics' ORDER BY [Timestamp] DESC;

    -- Section 2: Vehicles (Top 4)
    SELECT TOP (4) * FROM dbo.Listings WHERE HomeSection = N'vehicles' ORDER BY [Timestamp] DESC;

    -- Section 3: Furniture (Top 4)
    SELECT TOP (4) * FROM dbo.Listings WHERE HomeSection = N'furniture' ORDER BY [Timestamp] DESC;

    -- Section 4: Rooms (Top 3)
    SELECT TOP (3) * FROM dbo.Listings WHERE HomeSection = N'rooms' ORDER BY [Timestamp] DESC;

    -- Section 5: Fresh recommendations
    ;WITH FeaturedIds AS
    (
        SELECT TOP (4) Id FROM dbo.Listings WHERE HomeSection = N'electronics' ORDER BY [Timestamp] DESC
        UNION ALL
        SELECT TOP (4) Id FROM dbo.Listings WHERE HomeSection = N'vehicles' ORDER BY [Timestamp] DESC
        UNION ALL
        SELECT TOP (4) Id FROM dbo.Listings WHERE HomeSection = N'furniture' ORDER BY [Timestamp] DESC
        UNION ALL
        SELECT TOP (3) Id FROM dbo.Listings WHERE HomeSection = N'rooms' ORDER BY [Timestamp] DESC
    )
    SELECT TOP (12) l.*
    FROM dbo.Listings l
    WHERE l.Id NOT IN (SELECT Id FROM FeaturedIds)
    ORDER BY l.[Timestamp] DESC;
END
GO

-- 4C. Get single listing (+ photos)
CREATE OR ALTER PROCEDURE dbo.usp_Listings_GetById
    @Id NVARCHAR(64)
AS
BEGIN
    SET NOCOUNT ON;

    SELECT * FROM dbo.Listings WHERE Id = @Id;

    SELECT Id, ListingId, PhotoUrl, DisplayOrder
    FROM dbo.ListingPhotos
    WHERE ListingId = @Id
    ORDER BY DisplayOrder ASC;
END
GO

-- 4D. Create listing (Post Ad)
CREATE OR ALTER PROCEDURE dbo.usp_Listings_Create
    @Id                  NVARCHAR(64)   = NULL,
    @CategoryPage        NVARCHAR(32),
    @SubCategory         NVARCHAR(80),
    @Title               NVARCHAR(120),
    @Description         NVARCHAR(4000),
    @Price               DECIMAL(18, 2),
    @SalaryTo            DECIMAL(18, 2) = NULL,
    @SalaryPeriod        NVARCHAR(32)   = NULL,
    @JobType             NVARCHAR(48)   = NULL,
    @Brand               NVARCHAR(80)   = NULL,
    @Year                INT            = 2024,
    @FuelType            NVARCHAR(32)   = NULL,
    @Transmission        NVARCHAR(32)   = NULL,
    @KmsDriven           NVARCHAR(48)   = NULL,
    @Owners              NVARCHAR(24)   = NULL,
    @Condition           NVARCHAR(64)   = NULL,
    @Size                NVARCHAR(32)   = NULL,
    @RentalDuration      NVARCHAR(64)   = NULL,
    @TransmissionFuel    NVARCHAR(64)   = NULL,
    @VerificationPermits NVARCHAR(80)   = NULL,
    @SeatingCapacity     NVARCHAR(64)   = NULL,
    @VehicleType         NVARCHAR(64)   = NULL,
    @BatteryType         NVARCHAR(64)   = NULL,
    @PetType             NVARCHAR(64)   = NULL,
    @PetAgeGroup         NVARCHAR(64)   = NULL,
    @PetHealth           NVARCHAR(64)   = NULL,
    @StateName           NVARCHAR(64)   = N'Odisha',
    @CityName            NVARCHAR(80)   = N'Bhubaneshwar',
    @Neighbourhood       NVARCHAR(64),
    @SellerName          NVARCHAR(64)   = N'Yash',
    @SellerPhone         NVARCHAR(24)   = NULL,
    @PrimaryImage        NVARCHAR(MAX)  = NULL,
    @PhotosJson          NVARCHAR(MAX)  = N'[]'
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    DECLARE @Cat NVARCHAR(32) = LOWER(LTRIM(RTRIM(@CategoryPage)));
    IF NOT EXISTS (SELECT 1 FROM dbo.Categories WHERE Id = @Cat)
    BEGIN
        DECLARE @CatMsg NVARCHAR(200) = N'Unsupported category "' + ISNULL(@CategoryPage, N'') + N'".';
        THROW 50001, @CatMsg, 1;
    END

    SET @PhotosJson = ISNULL(NULLIF(LTRIM(RTRIM(@PhotosJson)), N''), N'[]');
    IF ISJSON(@PhotosJson) <> 1 SET @PhotosJson = N'[]';

    IF @Id IS NULL OR LTRIM(RTRIM(@Id)) = N''
    BEGIN
        SET @Id = N'post-' + CAST(DATEDIFF_BIG(MILLISECOND, '1970-01-01', SYSUTCDATETIME()) AS NVARCHAR(32))
                  + N'-' + RIGHT(CONVERT(NVARCHAR(36), NEWID()), 4);
    END

    IF EXISTS (SELECT 1 FROM dbo.Listings WHERE Id = @Id)
    BEGIN
        DECLARE @DupMsg NVARCHAR(200) = N'Listing "' + @Id + N'" already exists.';
        THROW 50002, @DupMsg, 1;
    END

    DECLARE @ResolvedSub NVARCHAR(80) = CASE WHEN @SubCategory = N'Cars' THEN N'Hatchbacks & Sedans' ELSE LTRIM(RTRIM(@SubCategory)) END;
    DECLARE @PriceSuffix NVARCHAR(24) = NULL;
    DECLARE @SalaryRangeText NVARCHAR(64) = NULL;
    DECLARE @ChosenCondition NVARCHAR(64);
    DECLARE @SpecsLine NVARCHAR(200);
    DECLARE @Timestamp BIGINT = DATEDIFF_BIG(MILLISECOND, '1970-01-01', SYSUTCDATETIME());

    IF @Cat = N'jobs'
    BEGIN
        IF @SalaryTo IS NOT NULL AND @SalaryTo > @Price
            SET @SalaryRangeText = N'' + NCHAR(8377) + N' ' + FORMAT(@Price, N'N0', N'en-IN') + N' - ' + FORMAT(@SalaryTo, N'N0', N'en-IN');
        ELSE
            SET @SalaryRangeText = N'' + NCHAR(8377) + N' ' + FORMAT(@Price, N'N0', N'en-IN');
    END

    IF @Cat = N'rent-vehicle'
        SET @PriceSuffix = CASE WHEN @RentalDuration = N'Monthly / Lease' THEN N'/ mo' ELSE N'/ day' END;
    ELSE IF @Cat = N'rooms' AND @ResolvedSub LIKE N'%Rent%'
        SET @PriceSuffix = N'/ mo';

    SET @ChosenCondition = CASE
        WHEN @Cat = N'jobs' THEN N'Urgent Hiring'
        WHEN @Cat = N'rent-vehicle' THEN N'Sanitized & Ready'
        ELSE ISNULL(NULLIF(@Condition, N''), N'Like New / Mint')
    END;

    SET @SpecsLine = CASE @Cat
        WHEN N'cars' THEN CONCAT(ISNULL(@Year, 2024), N' ' + NCHAR(183) + N' ', ISNULL(NULLIF(@KmsDriven, N''), N'25,000 km'), N' ' + NCHAR(183) + N' ', ISNULL(@FuelType, N'Petrol'))
        WHEN N'jobs' THEN CONCAT(ISNULL(@JobType, N'Full-Time'), N' ' + NCHAR(183) + N' ', ISNULL(@SalaryPeriod, N'Monthly'), N' ' + NCHAR(183) + N' Zero Registration Fee')
        WHEN N'rent-vehicle' THEN CONCAT(ISNULL(@Year, 2024), N' ' + NCHAR(183) + N' ', ISNULL(@TransmissionFuel, N'Diesel'), N' ' + NCHAR(183) + N' ', ISNULL(@RentalDuration, N'Daily Rental'), CASE WHEN NULLIF(@SeatingCapacity, N'') IS NOT NULL THEN N' ' + NCHAR(183) + N' ' + @SeatingCapacity ELSE N'' END)
        ELSE CONCAT(CASE WHEN NULLIF(@Brand, N'') IS NOT NULL THEN @Brand + N' ' + NCHAR(183) + N' ' ELSE N'' END, @ChosenCondition)
    END;

    IF @PrimaryImage IS NULL OR LTRIM(RTRIM(@PrimaryImage)) = N''
        SET @PrimaryImage = NULLIF(JSON_VALUE(@PhotosJson, N'$[0]'), N'');

    IF @PrimaryImage IS NULL OR LTRIM(RTRIM(@PrimaryImage)) = N''
    BEGIN
        SET @PrimaryImage = CASE @Cat
            WHEN N'cars' THEN N'/assets/images/car_white_hatchback_1794766452172.jpg'
            WHEN N'motorcycles' THEN N'/assets/images/moto_classic_cruiser_1794766456999.jpg'
            WHEN N'phones' THEN N'/assets/images/phone_flagship_titanium_1794766454234.jpg'
            WHEN N'furniture' THEN N'/assets/images/furniture_velvet_sofa_1794766454425.jpg'
            WHEN N'bicycles' THEN N'/assets/images/cycle_mountain_road_1794766457179.jpg'
            WHEN N'appliances' THEN N'/assets/images/appliance_fridge_washer_1794766456978.jpg'
            WHEN N'electronics' THEN N'/assets/images/electronics_drone_watch_tv_1794766456875.jpg'
            WHEN N'rooms' THEN N'/assets/images/realestate_apartment_plot_1794766457816.jpg'
            WHEN N'jobs' THEN N'/assets/images/job_office_work_1794768950742.jpg'
            WHEN N'fashion' THEN N'/assets/images/fashion_streetwear_sneakers_1794768950440.jpg'
            WHEN N'hobbies' THEN N'/assets/images/hobby_guitar_music_1794768950335.jpg'
            WHEN N'pets' THEN N'/assets/images/pet_golden_puppy_1794834611358.jpg'
            WHEN N'ev-autos' THEN N'/assets/images/ev_passenger_auto_1794835431980.jpg'
            WHEN N'rent-vehicle' THEN CASE @ResolvedSub
                WHEN N'Rent-BUSES' THEN N'/assets/images/rent_tempo_traveller_1794844182905.jpg'
                WHEN N'Rent-AUTOS' THEN N'/assets/images/rent_cng_passenger_auto_1794844183937.jpg'
                ELSE N'/assets/images/rent_suv_innova_crysta_1794844182225.jpg'
            END
            ELSE N'/assets/images/car_white_hatchback_1794766452172.jpg'
        END;
    END

    BEGIN TRANSACTION;

    INSERT INTO dbo.Listings
    (
        Id, Title, Price, PriceSuffix, SalaryRangeText, SalaryPeriod, JobType, RecruiterStatus,
        RentalDuration, TransmissionFuel, VerificationPermits, SeatingCapacity,
        VehicleType, BatteryType, PetType, PetAgeGroup, PetHealth,
        CategoryPage, SubCategory, Brand, [Year], FuelType, Transmission, KmsDriven, Owners, Size, [Condition],
        SpecsLine, Location, Area, City, DateLabel, [Timestamp],
        Featured, VerifiedUser, Elite, ShowCallIcon, Image, PhotosJson, Description, SellerName, SellerSince, SellerPhone
    )
    VALUES
    (
        @Id, LTRIM(RTRIM(@Title)), @Price, @PriceSuffix, @SalaryRangeText,
        CASE WHEN @Cat = N'jobs' THEN ISNULL(@SalaryPeriod, N'Monthly') ELSE NULL END,
        CASE WHEN @Cat = N'jobs' THEN ISNULL(@JobType, N'Full-Time') ELSE NULL END,
        CASE WHEN @Cat = N'jobs' THEN N'Verified Recruiter' ELSE NULL END,
        CASE WHEN @Cat = N'rent-vehicle' THEN ISNULL(@RentalDuration, N'Daily Rental') ELSE NULL END,
        CASE WHEN @Cat = N'rent-vehicle' THEN ISNULL(@TransmissionFuel, N'Diesel') ELSE NULL END,
        CASE WHEN @Cat IN (N'rent-vehicle', N'ev-autos') THEN @VerificationPermits ELSE NULL END,
        CASE WHEN @Cat = N'rent-vehicle' THEN @SeatingCapacity ELSE NULL END,
        CASE WHEN @Cat = N'ev-autos' THEN @VehicleType ELSE NULL END,
        CASE WHEN @Cat = N'ev-autos' THEN @BatteryType ELSE NULL END,
        CASE WHEN @Cat = N'pets' THEN @PetType ELSE NULL END,
        CASE WHEN @Cat = N'pets' THEN @PetAgeGroup ELSE NULL END,
        CASE WHEN @Cat = N'pets' THEN @PetHealth ELSE NULL END,
        @Cat, @ResolvedSub, @Brand, ISNULL(@Year, 2024),
        CASE WHEN @Cat = N'cars' THEN @FuelType ELSE NULL END,
        CASE WHEN @Cat = N'cars' THEN @Transmission ELSE NULL END,
        @KmsDriven,
        CASE WHEN @Cat = N'cars' THEN @Owners ELSE NULL END,
        CASE WHEN @Cat = N'fashion' THEN @Size ELSE NULL END,
        @ChosenCondition,
        @SpecsLine,
        UPPER(LTRIM(RTRIM(@Neighbourhood))) + N', ' + UPPER(LTRIM(RTRIM(@CityName))),
        LTRIM(RTRIM(@Neighbourhood)),
        LTRIM(RTRIM(@CityName)) + N', ' + LTRIM(RTRIM(@StateName)),
        N'JUST NOW',
        @Timestamp,
        0, 1, 0, 0,
        @PrimaryImage,
        @PhotosJson,
        LTRIM(RTRIM(@Description)),
        LTRIM(RTRIM(@SellerName)),
        CASE WHEN @Cat = N'rent-vehicle' THEN N'Verified Fleet Operator' ELSE N'Member since 2026' END,
        @SellerPhone
    );

    INSERT INTO dbo.ListingPhotos (ListingId, PhotoUrl, DisplayOrder)
    SELECT @Id, [value], CAST([key] AS INT)
    FROM OPENJSON(@PhotosJson)
    WHERE [type] = 1;

    IF @@ROWCOUNT = 0
    BEGIN
        INSERT INTO dbo.ListingPhotos (ListingId, PhotoUrl, DisplayOrder)
        VALUES (@Id, @PrimaryImage, 0);
    END

    COMMIT TRANSACTION;

    SELECT * FROM dbo.Listings WHERE Id = @Id;
END
GO

-- 4E. Update listing
CREATE OR ALTER PROCEDURE dbo.usp_Listings_Update
    @Id                  NVARCHAR(64),
    @Title               NVARCHAR(120)  = NULL,
    @Description         NVARCHAR(4000) = NULL,
    @Price               DECIMAL(18, 2) = NULL,
    @SubCategory         NVARCHAR(80)   = NULL,
    @Brand               NVARCHAR(80)   = NULL,
    @Year                INT            = NULL,
    @Condition           NVARCHAR(64)   = NULL,
    @FuelType            NVARCHAR(32)   = NULL,
    @Transmission        NVARCHAR(32)   = NULL,
    @KmsDriven           NVARCHAR(48)   = NULL,
    @Owners              NVARCHAR(24)   = NULL,
    @RentalDuration      NVARCHAR(64)   = NULL,
    @TransmissionFuel    NVARCHAR(64)   = NULL,
    @VerificationPermits NVARCHAR(80)   = NULL,
    @SeatingCapacity     NVARCHAR(64)   = NULL,
    @PhotosJson          NVARCHAR(MAX)  = NULL
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    IF NOT EXISTS (SELECT 1 FROM dbo.Listings WHERE Id = @Id)
    BEGIN
        DECLARE @NfMsg NVARCHAR(200) = N'Listing "' + ISNULL(@Id, N'') + N'" not found.';
        THROW 50003, @NfMsg, 1;
    END

    IF @PhotosJson IS NOT NULL AND ISJSON(@PhotosJson) <> 1 SET @PhotosJson = NULL;

    BEGIN TRANSACTION;

    UPDATE dbo.Listings
    SET
        Title               = COALESCE(NULLIF(LTRIM(RTRIM(@Title)), N''), Title),
        Description         = COALESCE(NULLIF(LTRIM(RTRIM(@Description)), N''), Description),
        Price               = COALESCE(@Price, Price),
        SubCategory         = COALESCE(NULLIF(LTRIM(RTRIM(@SubCategory)), N''), SubCategory),
        Brand               = COALESCE(@Brand, Brand),
        [Year]              = COALESCE(@Year, [Year]),
        [Condition]         = COALESCE(NULLIF(@Condition, N''), [Condition]),
        FuelType            = COALESCE(@FuelType, FuelType),
        Transmission        = COALESCE(@Transmission, Transmission),
        KmsDriven           = COALESCE(@KmsDriven, KmsDriven),
        Owners              = COALESCE(@Owners, Owners),
        RentalDuration      = COALESCE(@RentalDuration, RentalDuration),
        TransmissionFuel    = COALESCE(@TransmissionFuel, TransmissionFuel),
        VerificationPermits = COALESCE(@VerificationPermits, VerificationPermits),
        SeatingCapacity     = COALESCE(@SeatingCapacity, SeatingCapacity),
        PhotosJson          = COALESCE(@PhotosJson, PhotosJson)
    WHERE Id = @Id;

    IF @PhotosJson IS NOT NULL
       AND EXISTS (SELECT 1 FROM OPENJSON(@PhotosJson) WHERE [type] = 1)
    BEGIN
        DELETE FROM dbo.ListingPhotos WHERE ListingId = @Id;

        INSERT INTO dbo.ListingPhotos (ListingId, PhotoUrl, DisplayOrder)
        SELECT @Id, [value], CAST([key] AS INT)
        FROM OPENJSON(@PhotosJson)
        WHERE [type] = 1;

        UPDATE dbo.Listings
        SET Image = ISNULL((SELECT TOP (1) PhotoUrl FROM dbo.ListingPhotos WHERE ListingId = @Id ORDER BY DisplayOrder ASC), Image)
        WHERE Id = @Id;
    END

    COMMIT TRANSACTION;

    SELECT * FROM dbo.Listings WHERE Id = @Id;
END
GO

-- 4F. Delete listing
CREATE OR ALTER PROCEDURE dbo.usp_Listings_Delete
    @Id NVARCHAR(64)
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM dbo.Listings WHERE Id = @Id;
    SELECT @@ROWCOUNT AS DeletedRows;
END
GO

-- 4G. Categories with live counts
CREATE OR ALTER PROCEDURE dbo.usp_Categories_GetAllWithCounts
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        c.*,
        ISNULL(cnt.LiveListingCount, 0) AS LiveListingCount
    FROM dbo.Categories c
    LEFT JOIN (
        SELECT CategoryPage, COUNT(1) AS LiveListingCount
        FROM dbo.Listings
        GROUP BY CategoryPage
    ) cnt ON cnt.CategoryPage = c.Id
    ORDER BY c.DisplayOrder ASC;
END
GO

-- 4H. Locations and areas
CREATE OR ALTER PROCEDURE dbo.usp_Locations_GetAreas
    @DisplayLocation NVARCHAR(120) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    SELECT Id, StateName, CityName, DisplayLocation, AreaName, DefaultAdCount, IsPopular
    FROM dbo.Locations
    WHERE @DisplayLocation IS NULL OR DisplayLocation = @DisplayLocation
    ORDER BY DisplayLocation ASC, DefaultAdCount DESC;
END
GO

-- 4I. Wishlist get
CREATE OR ALTER PROCEDURE dbo.usp_Wishlist_GetByUser
    @UserId NVARCHAR(64) = N'bikram-k'
AS
BEGIN
    SET NOCOUNT ON;

    SELECT l.*, w.CreatedAtUtc AS SavedAtUtc
    FROM dbo.WishlistItems w
    INNER JOIN dbo.Listings l ON l.Id = w.ListingId
    WHERE w.UserId = @UserId
    ORDER BY w.CreatedAtUtc DESC;
END
GO

-- 4J. Wishlist toggle
CREATE OR ALTER PROCEDURE dbo.usp_Wishlist_Toggle
    @UserId    NVARCHAR(64) = N'bikram-k',
    @ListingId NVARCHAR(64)
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    IF NOT EXISTS (SELECT 1 FROM dbo.Listings WHERE Id = @ListingId)
    BEGIN
        DECLARE @NfMsg NVARCHAR(200) = N'Listing "' + ISNULL(@ListingId, N'') + N'" not found.';
        THROW 50004, @NfMsg, 1;
    END

    DECLARE @Saved BIT;

    BEGIN TRANSACTION;

    IF EXISTS (SELECT 1 FROM dbo.WishlistItems WHERE UserId = @UserId AND ListingId = @ListingId)
    BEGIN
        DELETE FROM dbo.WishlistItems WHERE UserId = @UserId AND ListingId = @ListingId;
        SET @Saved = 0;
    END
    ELSE
    BEGIN
        INSERT INTO dbo.WishlistItems (UserId, ListingId) VALUES (@UserId, @ListingId);
        SET @Saved = 1;
    END

    COMMIT TRANSACTION;

    SELECT @Saved AS Saved;
    SELECT ListingId FROM dbo.WishlistItems WHERE UserId = @UserId ORDER BY CreatedAtUtc DESC;
END
GO

-- 4K. Chat threads + messages for a user
CREATE OR ALTER PROCEDURE dbo.usp_Chats_GetThreadsByUser
    @UserId NVARCHAR(64) = N'bikram-k'
AS
BEGIN
    SET NOCOUNT ON;

    SELECT Id, UserId, ListingId, ListingTitle, ListingPrice, ListingImage, SellerName, UpdatedAtUtc
    FROM dbo.ChatThreads
    WHERE UserId = @UserId
    ORDER BY UpdatedAtUtc DESC;

    SELECT m.Id, m.ChatThreadId, t.ListingId, m.Sender, m.[Text], m.[Time], m.OfferAmount, m.CreatedAtUtc
    FROM dbo.ChatMessages m
    INNER JOIN dbo.ChatThreads t ON t.Id = m.ChatThreadId
    WHERE t.UserId = @UserId
    ORDER BY m.CreatedAtUtc ASC;
END
GO

-- 4L. Start chat thread or append message/offer
CREATE OR ALTER PROCEDURE dbo.usp_Chats_StartOrAppend
    @UserId         NVARCHAR(64)   = N'bikram-k',
    @ListingId      NVARCHAR(64),
    @InitialMessage NVARCHAR(2000) = NULL,
    @OfferAmount    DECIMAL(18, 2) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    DECLARE @ListingTitle NVARCHAR(160);
    DECLARE @ListingPrice DECIMAL(18, 2);
    DECLARE @ListingImage NVARCHAR(MAX);
    DECLARE @SellerName   NVARCHAR(64);
    DECLARE @Area         NVARCHAR(64);

    SELECT
        @ListingTitle = Title,
        @ListingPrice = Price,
        @ListingImage = Image,
        @SellerName   = SellerName,
        @Area         = Area
    FROM dbo.Listings
    WHERE Id = @ListingId;

    IF @ListingTitle IS NULL
    BEGIN
        DECLARE @NfMsg NVARCHAR(200) = N'Listing "' + ISNULL(@ListingId, N'') + N'" not found.';
        THROW 50005, @NfMsg, 1;
    END

    DECLARE @ThreadId INT;
    DECLARE @NowLabel NVARCHAR(32) = FORMAT(GETDATE(), N'hh:mm tt', N'en-US');
    DECLARE @Msg NVARCHAR(2000) = NULLIF(LTRIM(RTRIM(@InitialMessage)), N'');

    BEGIN TRANSACTION;

    SELECT @ThreadId = Id FROM dbo.ChatThreads WHERE UserId = @UserId AND ListingId = @ListingId;

    IF @ThreadId IS NULL
    BEGIN
        INSERT INTO dbo.ChatThreads (UserId, ListingId, ListingTitle, ListingPrice, ListingImage, SellerName, UpdatedAtUtc)
        VALUES (@UserId, @ListingId, @ListingTitle, @ListingPrice, @ListingImage, @SellerName, SYSUTCDATETIME());

        SET @ThreadId = SCOPE_IDENTITY();

        IF @Msg IS NOT NULL
        BEGIN
            INSERT INTO dbo.ChatMessages (Id, ChatThreadId, Sender, [Text], [Time], OfferAmount, CreatedAtUtc)
            VALUES (N'm-' + LOWER(CONVERT(NVARCHAR(36), NEWID())), @ThreadId, N'buyer', @Msg, @NowLabel, @OfferAmount, SYSUTCDATETIME());

            INSERT INTO dbo.ChatMessages (Id, ChatThreadId, Sender, [Text], [Time], OfferAmount, CreatedAtUtc)
            VALUES (
                N'm-' + LOWER(CONVERT(NVARCHAR(36), NEWID())),
                @ThreadId,
                N'seller',
                LEFT(N'Thanks for reaching out! "' + @ListingTitle + N'" is available in ' + @Area + N'. When would you like to check it?', 2000),
                @NowLabel,
                NULL,
                DATEADD(MILLISECOND, 5, SYSUTCDATETIME())
            );
        END
    END
    ELSE IF @Msg IS NOT NULL
    BEGIN
        INSERT INTO dbo.ChatMessages (Id, ChatThreadId, Sender, [Text], [Time], OfferAmount, CreatedAtUtc)
        VALUES (N'm-' + LOWER(CONVERT(NVARCHAR(36), NEWID())), @ThreadId, N'buyer', @Msg, @NowLabel, @OfferAmount, SYSUTCDATETIME());

        UPDATE dbo.ChatThreads SET UpdatedAtUtc = SYSUTCDATETIME() WHERE Id = @ThreadId;
    END

    COMMIT TRANSACTION;

    SELECT Id, UserId, ListingId, ListingTitle, ListingPrice, ListingImage, SellerName, UpdatedAtUtc
    FROM dbo.ChatThreads WHERE Id = @ThreadId;

    SELECT Id, ChatThreadId, Sender, [Text], [Time], OfferAmount, CreatedAtUtc
    FROM dbo.ChatMessages WHERE ChatThreadId = @ThreadId ORDER BY CreatedAtUtc ASC;
END
GO

-- 4M. Send message to existing chat thread
CREATE OR ALTER PROCEDURE dbo.usp_Chats_SendMessage
    @UserId      NVARCHAR(64)   = N'bikram-k',
    @ListingId   NVARCHAR(64),
    @Text        NVARCHAR(2000),
    @OfferAmount DECIMAL(18, 2) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    DECLARE @ThreadId INT;
    SELECT @ThreadId = Id FROM dbo.ChatThreads WHERE UserId = @UserId AND ListingId = @ListingId;

    IF @ThreadId IS NULL
    BEGIN
        DECLARE @NfMsg NVARCHAR(200) = N'Chat thread for listing "' + ISNULL(@ListingId, N'') + N'" not found.';
        THROW 50006, @NfMsg, 1;
    END

    IF NULLIF(LTRIM(RTRIM(@Text)), N'') IS NULL
    BEGIN
        THROW 50007, N'Message text cannot be empty.', 1;
    END

    DECLARE @NowLabel NVARCHAR(32) = FORMAT(GETDATE(), N'hh:mm tt', N'en-US');

    BEGIN TRANSACTION;

    INSERT INTO dbo.ChatMessages (Id, ChatThreadId, Sender, [Text], [Time], OfferAmount, CreatedAtUtc)
    VALUES (N'm-' + LOWER(CONVERT(NVARCHAR(36), NEWID())), @ThreadId, N'buyer', LTRIM(RTRIM(@Text)), @NowLabel, @OfferAmount, SYSUTCDATETIME());

    UPDATE dbo.ChatThreads SET UpdatedAtUtc = SYSUTCDATETIME() WHERE Id = @ThreadId;

    COMMIT TRANSACTION;

    SELECT Id, UserId, ListingId, ListingTitle, ListingPrice, ListingImage, SellerName, UpdatedAtUtc
    FROM dbo.ChatThreads WHERE Id = @ThreadId;

    SELECT Id, ChatThreadId, Sender, [Text], [Time], OfferAmount, CreatedAtUtc
    FROM dbo.ChatMessages WHERE ChatThreadId = @ThreadId ORDER BY CreatedAtUtc ASC;
END
GO

-- 4N. User Profile Get
CREATE OR ALTER PROCEDURE dbo.usp_UserProfile_Get
    @UserId NVARCHAR(64) = N'bikram-k'
AS
BEGIN
    SET NOCOUNT ON;

    IF NOT EXISTS (SELECT 1 FROM dbo.UserProfiles WHERE Id = @UserId)
    BEGIN
        INSERT INTO dbo.UserProfiles (Id, Name, Email, PhoneNumber, Location, Bio, AvatarUrl, MemberSince, IsVerified, IsEliteBuyer, IsEliteSeller, UpdatedAtUtc)
        VALUES (@UserId, N'Yash K.', N'yash.quickx@example.com', N'+91 98765 43210', N'Bhubaneshwar, Odisha', N'Active member on Quickx India.', N'/assets/user_avatar_default.png', N'Member since 2026', 1, 1, 0, SYSUTCDATETIME());
    END

    SELECT
        u.*,
        (SELECT COUNT(1) FROM dbo.Listings WHERE SellerName = u.Name OR SellerName = N'Yash') AS ActiveAdsCount,
        (SELECT COUNT(1) FROM dbo.WishlistItems WHERE UserId = @UserId) AS WishlistCount,
        (SELECT COUNT(1) FROM dbo.ChatThreads WHERE UserId = @UserId) AS ChatThreadsCount
    FROM dbo.UserProfiles u
    WHERE u.Id = @UserId;
END
GO

-- 4O. User Profile Update
CREATE OR ALTER PROCEDURE dbo.usp_UserProfile_Update
    @UserId       NVARCHAR(64)   = N'bikram-k',
    @Name         NVARCHAR(80)   = NULL,
    @Email        NVARCHAR(120)  = NULL,
    @PhoneNumber  NVARCHAR(24)   = NULL,
    @Location     NVARCHAR(160)  = NULL,
    @Bio          NVARCHAR(500)  = NULL,
    @AvatarUrl    NVARCHAR(MAX)  = NULL,
    @IsEliteBuyer BIT            = NULL,
    @IsEliteSeller BIT           = NULL
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    IF NOT EXISTS (SELECT 1 FROM dbo.UserProfiles WHERE Id = @UserId)
    BEGIN
        INSERT INTO dbo.UserProfiles (Id, Name, Email, PhoneNumber, Location, Bio, AvatarUrl, MemberSince, IsVerified, IsEliteBuyer, IsEliteSeller, UpdatedAtUtc)
        VALUES (@UserId, ISNULL(@Name, N'Yash K.'), ISNULL(@Email, N'yash.quickx@example.com'), ISNULL(@PhoneNumber, N'+91 98765 43210'), ISNULL(@Location, N'Bhubaneshwar, Odisha'), @Bio, ISNULL(@AvatarUrl, N'/assets/user_avatar_default.png'), N'Member since 2026', 1, ISNULL(@IsEliteBuyer, 1), ISNULL(@IsEliteSeller, 0), SYSUTCDATETIME());
    END
    ELSE
    BEGIN
        UPDATE dbo.UserProfiles
        SET
            Name          = COALESCE(NULLIF(LTRIM(RTRIM(@Name)), N''), Name),
            Email         = COALESCE(NULLIF(LTRIM(RTRIM(@Email)), N''), Email),
            PhoneNumber   = COALESCE(NULLIF(LTRIM(RTRIM(@PhoneNumber)), N''), PhoneNumber),
            Location      = COALESCE(NULLIF(LTRIM(RTRIM(@Location)), N''), Location),
            Bio           = COALESCE(@Bio, Bio),
            AvatarUrl     = COALESCE(NULLIF(LTRIM(RTRIM(@AvatarUrl)), N''), AvatarUrl),
            IsEliteBuyer  = COALESCE(@IsEliteBuyer, IsEliteBuyer),
            IsEliteSeller = COALESCE(@IsEliteSeller, IsEliteSeller),
            UpdatedAtUtc  = SYSUTCDATETIME()
        WHERE Id = @UserId;
    END

    EXEC dbo.usp_UserProfile_Get @UserId = @UserId;
END
GO

PRINT '>>> QuickxDb Schema, Seed, and Stored Procedures successfully installed! <<<';
GO
