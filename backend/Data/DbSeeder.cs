using Microsoft.EntityFrameworkCore;
using Quickx.Api.Models;

namespace Quickx.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(QuickxDbContext db)
    {
        if (await db.Listings.AnyAsync())
        {
            return;
        }

        var listings = new List<Listing>
        {
            // CARS
            new()
            {
                Id = "car-1",
                Title = "Maruti Suzuki Swift VXi Manual (Mint Condition)",
                Price = 580000,
                CategoryPage = "cars",
                SubCategory = "Hatchbacks & Sedans",
                Brand = "Maruti Suzuki",
                Year = 2023,
                FuelType = "Petrol",
                Transmission = "Manual",
                KmsDriven = "32,000 km",
                Owners = "1st",
                Condition = "Like New / Mint",
                SpecsLine = "2023 · 32,000 km · Petrol · Manual",
                Location = "SAHEED NAGAR, BHUBANESHWAR",
                Area = "Saheed Nagar",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "2 DAYS AGO",
                Timestamp = 20261113,
                Featured = true,
                Image = "/assets/images/car_white_hatchback_1794766452172.jpg",
                Description = "Single-owner 2023 Maruti Suzuki Swift VXi Petrol Manual driven 32,000 km with complete authorized service history.",
                SellerName = "Amitav Mohanty",
                SellerSince = "Member since 2020",
                HomeSection = "vehicles"
            },
            new()
            {
                Id = "car-2",
                Title = "Hyundai Creta SX(O) 1.5 Diesel Automatic",
                Price = 1420000,
                CategoryPage = "cars",
                SubCategory = "SUVs & Crossovers",
                Brand = "Hyundai",
                Year = 2022,
                FuelType = "Diesel",
                Transmission = "Automatic",
                KmsDriven = "28,400 km",
                Owners = "1st",
                Condition = "Showroom Condition",
                SpecsLine = "2022 · 28,400 km · Diesel · Automatic",
                Location = "PATIA, BHUBANESHWAR",
                Area = "Patia",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "TODAY",
                Timestamp = 20261115,
                VerifiedUser = true,
                Image = "/assets/images/car_black_suv_1794766454034.jpg",
                Description = "Top-end Hyundai Creta SX(O) Diesel Automatic with panoramic sunroof, ventilated seats, and Bose audio.",
                SellerName = "Debashish Rout",
                SellerSince = "Member since 2019",
                HomeSection = "vehicles"
            },
            // MOTORCYCLES
            new()
            {
                Id = "moto-1",
                Title = "Royal Enfield Classic 350 Signals Marsh Grey ABS",
                Price = 165000,
                CategoryPage = "motorcycles",
                SubCategory = "Motorcycles & Scooters",
                Brand = "Royal Enfield",
                Year = 2023,
                EngineCC = "350cc & Above",
                KmsDriven = "9,200 km",
                Condition = "Like New / Mint",
                SpecsLine = "2023 · 9,200 km · Dual Channel ABS",
                Location = "NAYAPALLI, BHUBANESHWAR",
                Area = "Nayapalli",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "TODAY",
                Timestamp = 20261115,
                Featured = true,
                Image = "/assets/images/moto_classic_cruiser_1794766456999.jpg",
                Description = "Showroom condition J-series Classic 350 Signals edition with sump guard and backrest.",
                SellerName = "Subrat Jena",
                SellerSince = "Member since 2021",
                HomeSection = "vehicles"
            },
            // PHONES
            new()
            {
                Id = "phone-1",
                Title = "iPhone 16 Pro Desert Titanium 256 GB (Indian Unit, Box & Bill)",
                Price = 81000,
                CategoryPage = "phones",
                SubCategory = "Mobile Phones",
                Brand = "Apple",
                Year = 2024,
                Storage = "256 GB",
                Condition = "Like New / Flawless",
                SpecsLine = "256 GB · 98% Battery Health · Indian Unit",
                Location = "SAHEED NAGAR, BHUBANESHWAR",
                Area = "Saheed Nagar",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "3 DAYS AGO",
                Timestamp = 20261112,
                Featured = true,
                Image = "/assets/images/phone_flagship_titanium_1794766454234.jpg",
                Description = "Flawless iPhone 16 Pro Desert Titanium 256GB with original USB-C cable, box, and GST invoice.",
                SellerName = "Pratik Patnaik",
                SellerSince = "Member since 2020",
                HomeSection = "electronics"
            },
            // FURNITURE
            new()
            {
                Id = "furn-1",
                Title = "6-Seater Royal Velvet L-Shape Sofa with 4 Complimentary Cushions",
                Price = 18000,
                CategoryPage = "furniture",
                SubCategory = "Sofa & Dining",
                Brand = "Urban Ladder",
                Material = "Velvet & Foam",
                Condition = "Like New / Mint",
                SpecsLine = "High Density 40D Foam · Teak Frame",
                Location = "NAYAPALLI, BHUBANESHWAR",
                Area = "Nayapalli",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "YESTERDAY",
                Timestamp = 20261114,
                Featured = true,
                Image = "/assets/images/furniture_velvet_sofa_1794766454425.jpg",
                Description = "Plush L-shape sofa upholstered in stain-resistant royal beige velvet on solid teak frame.",
                SellerName = "Ananya Das",
                SellerSince = "Member since 2021",
                HomeSection = "furniture"
            },
            // BICYCLES
            new()
            {
                Id = "cyc-1",
                Title = "Firefox Bad Attitude 29T 21-Speed Shimano MTB",
                Price = 13500,
                CategoryPage = "bicycles",
                SubCategory = "MTB & Geared Cycles",
                Brand = "Firefox",
                Year = 2023,
                CycleType = "Mountain Bike (MTB)",
                Condition = "Like New / Mint",
                SpecsLine = "29 Inch · Dual Disc Brakes · Alloy Frame",
                Location = "PATIA, BHUBANESHWAR",
                Area = "Patia",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "TODAY",
                Timestamp = 20261115,
                Image = "/assets/images/cycle_mountain_road_1794766457179.jpg",
                Description = "Lightly ridden 21-speed Shimano Altus MTB with front suspension lockout and bottle cage.",
                SellerName = "Rohan Mishra",
                SellerSince = "Member since 2022"
            },
            // APPLIANCES
            new()
            {
                Id = "app-1",
                Title = "LG 322L 3-Star Smart Inverter Frost-Free Double Door Refrigerator",
                Price = 21500,
                CategoryPage = "appliances",
                SubCategory = "Refrigerators",
                Brand = "LG",
                Year = 2023,
                EnergyRating = "3 Star",
                Condition = "Like New / Mint",
                SpecsLine = "322 Litres · Convertible · Door Cooling+",
                Location = "JAYDEV VIHAR, BHUBANESHWAR",
                Area = "Jaydev Vihar",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "TODAY",
                Timestamp = 20261115,
                Image = "/assets/images/appliance_fridge_washer_1794766456978.jpg",
                Description = "Convertible LG double door refrigerator under compressor warranty with original bill.",
                SellerName = "Swati Panda",
                SellerSince = "Member since 2021"
            },
            // ELECTRONICS
            new()
            {
                Id = "elec-1",
                Title = "Sony Bravia 55-inch 4K Ultra HD Google Smart TV",
                Price = 38999,
                CategoryPage = "electronics",
                SubCategory = "Smart TVs & Streaming",
                Brand = "Sony",
                Year = 2023,
                Connectivity = "Wi-Fi & HDMI",
                Condition = "Like New / Mint",
                SpecsLine = "55 Inch 4K HDR · Dolby Atmos · Google TV",
                Location = "SAHEED NAGAR, BHUBANESHWAR",
                Area = "Saheed Nagar",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "YESTERDAY",
                Timestamp = 20261114,
                Image = "/assets/images/electronics_drone_watch_tv_1794766456875.jpg",
                Description = "Crystal clear Sony Bravia 4K Google TV with wall mount, voice remote, and zero dead pixels.",
                SellerName = "Siddharth Ray",
                SellerSince = "Member since 2020",
                HomeSection = "electronics"
            },
            // HOBBIES
            new()
            {
                Id = "hob-1",
                Title = "Yamaha F310 Acoustic Guitar with Padded Gig Bag & Tuner",
                Price = 7500,
                CategoryPage = "hobbies",
                SubCategory = "Musical Instruments",
                Brand = "Yamaha",
                PopularInterest = "Musical",
                Condition = "Like New / Mint",
                SpecsLine = "Musical Instruments · Guitars · Rosewood",
                Location = "PATIA, BHUBANESHWAR",
                Area = "Patia",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "YESTERDAY",
                Timestamp = 20261114,
                Featured = true,
                Image = "/assets/images/hobby_guitar_music_1794768950335.jpg",
                Description = "Yamaha F310 spruce top acoustic guitar with low action, fresh strings, tuner, and padded bag.",
                SellerName = "Saurav Mishra",
                SellerSince = "Member since 2021"
            },
            // FASHION
            new()
            {
                Id = "fash-1",
                Title = "Pure Silk Bridal Lehenga with Zardozi Dupatta (Worn Once)",
                Price = 14500,
                CategoryPage = "fashion",
                SubCategory = "Designer & Bridal Wear",
                Brand = "Manyavar",
                GenderFit = "Women",
                Size = "Free Size",
                Condition = "Like New / Mint",
                SpecsLine = "Bridal Wear · Pure Silk · Free Size",
                Location = "PATIA, BHUBANESHWAR",
                Area = "Patia",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "YESTERDAY",
                Timestamp = 20261114,
                Featured = true,
                Image = "/assets/images/fashion_ethnic_bridal_1794768948694.jpg",
                Description = "Handcrafted pure silk bridal lehenga with intricate zari embroidery and dry-cleaned bag.",
                SellerName = "Ankita Patnaik",
                SellerSince = "Member since 2021"
            },
            // JOBS
            new()
            {
                Id = "job-1",
                Title = "Delivery Partner Job | Swiggy & Blinkit Instant Onboarding",
                Price = 35000,
                SalaryRangeText = "₹ 35,000 - 40,000",
                SalaryPeriod = "Monthly",
                JobType = "Full-Time",
                RecruiterStatus = "Verified Recruiter",
                CategoryPage = "jobs",
                SubCategory = "Delivery Partners & Drivers",
                Condition = "Urgent Hiring",
                SpecsLine = "Full-Time · Zero Registration Fee · Weekly Payouts",
                Location = "PATIA, BHUBANESHWAR",
                Area = "Patia",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "TODAY",
                Timestamp = 20261115,
                Featured = true,
                ShowCallIcon = true,
                Image = "/assets/images/job_delivery_rider_1794768948665.jpg",
                Description = "Immediate openings for Delivery Partners with joining bonus up to ₹5,000 and insurance.",
                SellerName = "QuickHire Logistics",
                SellerSince = "Verified Recruiter"
            },
            // PETS
            new()
            {
                Id = "pet-1",
                Title = "KCI Certified Golden Retriever Male Puppy (Vaccinated & Dewormed)",
                Price = 14500,
                CategoryPage = "pets",
                SubCategory = "Dogs & Puppies",
                Brand = "Golden Retriever",
                PetType = "Dogs & Pups",
                PetAgeGroup = "Puppy (0 - 3 Months)",
                PetHealth = "Fully Vaccinated",
                Condition = "Healthy & Active",
                SpecsLine = "Dogs & Puppies · Golden Retriever · 45 Days Old",
                Location = "PATIA, BHUBANESHWAR",
                Area = "Patia",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "YESTERDAY",
                Timestamp = 20261114,
                Featured = true,
                Image = "/assets/images/pet_golden_puppy_1794834611358.jpg",
                Description = "45-day-old Golden Retriever male puppy with DHPPi vaccine completed and KCI papers ready.",
                SellerName = "Paws & Care Bhubaneshwar",
                SellerSince = "Member since 2021"
            },
            // EV AUTOS
            new()
            {
                Id = "ev-1",
                Title = "Mahindra Treo Electric Auto Rickshaw (Under Warranty, Single Owner)",
                Price = 195000,
                CategoryPage = "ev-autos",
                SubCategory = "Passenger EV Auto (3+1 / 4+1)",
                Brand = "Mahindra Electric (Treo / Zor)",
                Year = 2023,
                VehicleType = "Passenger E-Auto",
                BatteryType = "Lithium-ion (Swappable / Fixed)",
                KmsDriven = "10,000 km - 30,000 km",
                VerificationPermits = "Single Owner",
                Condition = "Under Warranty",
                SpecsLine = "2023 · 14,200 km · Li-ion 7.37 kWh · 130 km Range",
                Location = "PATIA, BHUBANESHWAR",
                Area = "Patia",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "TODAY",
                Timestamp = 20261115,
                Featured = true,
                Image = "/assets/images/ev_passenger_auto_1794835431980.jpg",
                Description = "Single-owner 2023 Mahindra Treo Plus electric passenger auto with OEM warranty and fast home charger.",
                SellerName = "Ramesh Swain",
                SellerSince = "Member since 2021"
            },
            // RENT-VEHICLE (BUSES, CARS, AUTOS)
            new()
            {
                Id = "rent-1",
                Title = "Force Urbania Luxury 17-Seater Tempo Traveller (With Driver)",
                Price = 4500,
                PriceSuffix = "/ day",
                CategoryPage = "rent-vehicle",
                SubCategory = "Rent-BUSES",
                Brand = "Force Urbania / Traveller",
                Year = 2023,
                RentalDuration = "With Driver",
                TransmissionFuel = "Diesel",
                SeatingCapacity = "17-Seater Luxury",
                VerificationPermits = "All India Tourist Permit (AITP)",
                Condition = "Sanitized & Ready",
                SpecsLine = "2023 · AC Pushback · All Odisha Permit · Music & USB",
                Location = "SAHEED NAGAR, BHUBANESHWAR",
                Area = "Saheed Nagar",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "TODAY",
                Timestamp = 20261115,
                Featured = true,
                Image = "/assets/images/rent_tempo_traveller_1794844182905.jpg",
                Description = "2023 Force Urbania 17-seater luxury AC tempo traveller with reclining pushback seats and uniformed chauffeur.",
                SellerName = "Kalinga Fleet Tours",
                SellerSince = "Verified Fleet Operator"
            },
            new()
            {
                Id = "rent-2",
                Title = "Volvo B11R 53-Seater Multi-Axle Luxury Tourist Coach Bus",
                Price = 18000,
                PriceSuffix = "/ day",
                CategoryPage = "rent-vehicle",
                SubCategory = "Rent-BUSES",
                Brand = "Volvo 9600 AC Multi-Axle Bus",
                Year = 2023,
                RentalDuration = "Outstation & Tour",
                TransmissionFuel = "Diesel",
                SeatingCapacity = "53-Seater AC Coach",
                VerificationPermits = "All India Tourist Permit (AITP)",
                Condition = "Showroom Fleet",
                SpecsLine = "Corporate & Pilgrimage · Long Route Tours · AITP Permit",
                Location = "CUTTACK ROAD, BHUBANESHWAR",
                Area = "Cuttack Road",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "YESTERDAY",
                Timestamp = 20261114,
                Featured = true,
                Image = "/assets/images/rent_luxury_coach_bus_1794844181739.jpg",
                Description = "Volvo multi-axle 53-seater semi-sleeper AC coach ideal for corporate tours and destination weddings.",
                SellerName = "Utkal Travels & Coaches",
                SellerSince = "Verified Fleet Operator"
            },
            new()
            {
                Id = "rent-5",
                Title = "Toyota Innova Crysta 2.4 ZX (Self-Drive & Chauffeur Available)",
                Price = 2800,
                PriceSuffix = "/ day",
                CategoryPage = "rent-vehicle",
                SubCategory = "Rent-CARS",
                Brand = "Toyota Innova Crysta / Hycross",
                Year = 2024,
                RentalDuration = "Self-Drive",
                TransmissionFuel = "Diesel",
                SeatingCapacity = "7-Seater Captain Seats",
                VerificationPermits = "Self-Drive Certified / Fastag OK",
                Condition = "Sanitized & Ready",
                SpecsLine = "2024 · Diesel Automatic · Clean Interiors · Zero Deposit",
                Location = "PATIA, BHUBANESHWAR",
                Area = "Patia",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "TODAY",
                Timestamp = 20261115,
                VerifiedUser = true,
                Image = "/assets/images/rent_suv_innova_crysta_1794844182225.jpg",
                Description = "2024 Toyota Innova Crysta 2.4 ZX 7-seater MPV with captain seats, active Fastag, and commercial insurance.",
                SellerName = "DriveEasy Rentals",
                SellerSince = "Verified Fleet Operator"
            },
            new()
            {
                Id = "rent-9",
                Title = "Bajaj Maxima Z Passenger Auto Rickshaw (Daily & Monthly Lease)",
                Price = 450,
                PriceSuffix = "/ day",
                CategoryPage = "rent-vehicle",
                SubCategory = "Rent-AUTOS",
                Brand = "Bajaj Maxima / Compact Auto",
                Year = 2022,
                RentalDuration = "Monthly / Lease",
                TransmissionFuel = "CNG/EV",
                SeatingCapacity = "3+1 Commercial Auto",
                VerificationPermits = "Commercial Yellow Plate",
                Condition = "Permit & Fitness Ready",
                SpecsLine = "2022 · CNG / LPG · Commercial Fitness & Yellow Plate",
                Location = "CUTTACK ROAD, BHUBANESHWAR",
                Area = "Cuttack Road",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "2 DAYS AGO",
                Timestamp = 20261113,
                Image = "/assets/images/rent_cng_passenger_auto_1794844183937.jpg",
                Description = "Bajaj Maxima Z CNG commercial passenger auto available on daily or monthly lease for licensed drivers.",
                SellerName = "Sahoo Auto Fleet",
                SellerSince = "Member since 2020"
            },
            // ROOMS & PLOTS
            new()
            {
                Id = "room-1",
                Title = "2BHK / 1BHK AVAILABLE RENT IN GATED SOCIETY",
                Price = 24000,
                PriceSuffix = "/ mo",
                CategoryPage = "rooms",
                SubCategory = "Apartments & Flats for Rent",
                Brand = "Gated Society",
                Condition = "Ready to Move",
                SpecsLine = "Gated Society · 24x7 Security · Lift & Power Backup",
                Location = "SAHEED NAGAR, BHUBANESHWAR",
                Area = "Saheed Nagar",
                City = "Bhubaneshwar, Odisha",
                DateLabel = "TODAY",
                Timestamp = 20261115,
                Image = "/assets/images/realestate_apartment_plot_1794766457816.jpg",
                Description = "Spacious sunlit 2BHK apartment in a gated community with covered car parking and 24x7 security.",
                SellerName = "Surya Residency",
                SellerSince = "Member since 2020",
                HomeSection = "rooms"
            }
        };

        await db.Listings.AddRangeAsync(listings);

        await db.WishlistItems.AddRangeAsync(
            new WishlistItem { UserId = "bikram-k", ListingId = "car-1" },
            new WishlistItem { UserId = "bikram-k", ListingId = "phone-1" }
        );

        var starterThread = new ChatThread
        {
            UserId = "bikram-k",
            ListingId = "car-1",
            ListingTitle = "Maruti Suzuki Swift VXi Manual (Mint Condition)",
            ListingPrice = 580000,
            ListingImage = "/assets/images/car_white_hatchback_1794766452172.jpg",
            SellerName = "Amitav Mohanty",
            Messages = new List<ChatMessage>
            {
                new()
                {
                    Id = "m1",
                    Sender = "seller",
                    Text = "Hello! The Maruti Swift VXi is available for inspection in Saheed Nagar today.",
                    Time = "10:05 AM"
                }
            }
        };

        await db.ChatThreads.AddAsync(starterThread);

        if (!await db.UserProfiles.AnyAsync())
        {
            await db.UserProfiles.AddAsync(new UserProfile
            {
                Id = "bikram-k",
                Name = "Yash K.",
                Email = "yash.quickx@example.com",
                PhoneNumber = "+91 98765 43210",
                Location = "Bhubaneshwar, Odisha",
                Bio = "Active seller & buyer across electronics, cars & rentals on Quickx India.",
                AvatarUrl = "/assets/user_avatar_default.png",
                MemberSince = "Member since 2026",
                IsVerified = true,
                IsEliteBuyer = true,
                IsEliteSeller = false,
                UpdatedAtUtc = DateTime.UtcNow
            });
        }

        await db.SaveChangesAsync();
    }
}
