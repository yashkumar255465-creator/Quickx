using System.Globalization;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using Quickx.Api.Data;
using Quickx.Api.DTOs;
using Quickx.Api.Models;

namespace Quickx.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ListingsController : ControllerBase
{
    private readonly QuickxDbContext _db;
    private readonly IMemoryCache _cache;

    public ListingsController(QuickxDbContext db, IMemoryCache cache)
    {
        _db = db;
        _cache = cache;
    }

    [HttpGet]
    public async Task<ActionResult<PagedListingsResponse>> GetListings([FromQuery] ListingQueryParams query)
    {
        var cacheKey = $"listings_{query.CategoryPage}_{query.SubCategory}_{query.City}_{query.Area}_{query.MinBudget}_{query.MaxBudget}_{query.Brands}_{query.MinYear}_{query.MaxYear}_{query.Q}_{query.SortBy}_{query.Page}_{query.PageSize}";
        if (_cache.TryGetValue(cacheKey, out PagedListingsResponse? cachedRes) && cachedRes != null)
        {
            return Ok(cachedRes);
        }

        IQueryable<Listing> q = _db.Listings.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(query.CategoryPage) && query.CategoryPage != "all")
        {
            var cat = query.CategoryPage.Trim().ToLowerInvariant();
            q = q.Where(l => l.CategoryPage.ToLower() == cat);
        }

        if (!string.IsNullOrWhiteSpace(query.SubCategory) && query.SubCategory != "all")
        {
            var sub = query.SubCategory.Trim();
            q = q.Where(l => l.SubCategory == sub);
        }

        if (!string.IsNullOrWhiteSpace(query.City))
        {
            var city = query.City.Trim().ToLowerInvariant();
            q = q.Where(l => l.City.ToLower().Contains(city) || l.Location.ToLower().Contains(city));
        }

        if (!string.IsNullOrWhiteSpace(query.Area) && query.Area != "all")
        {
            var area = query.Area.Trim();
            q = q.Where(l => l.Area == area);
        }

        if (query.MinBudget.HasValue)
        {
            q = q.Where(l => l.Price >= query.MinBudget.Value);
        }

        if (query.MaxBudget.HasValue)
        {
            q = q.Where(l => l.Price <= query.MaxBudget.Value);
        }

        if (query.MinYear.HasValue)
        {
            q = q.Where(l => l.Year != null && l.Year >= query.MinYear.Value);
        }

        if (query.MaxYear.HasValue)
        {
            q = q.Where(l => l.Year != null && l.Year <= query.MaxYear.Value);
        }

        var brands = SplitCsv(query.Brands);
        if (brands.Count > 0)
        {
            q = q.Where(l => l.Brand != null && brands.Contains(l.Brand));
        }

        // Category-specific extra filters (EF Core SQL-translatable IN clauses)
        var fuelTypes = SplitCsv(query.FuelType);
        if (fuelTypes.Count > 0) q = q.Where(l => l.FuelType != null && fuelTypes.Contains(l.FuelType));

        var transmissions = SplitCsv(query.Transmission);
        if (transmissions.Count > 0) q = q.Where(l => l.Transmission != null && transmissions.Contains(l.Transmission));

        var storages = SplitCsv(query.Storage);
        if (storages.Count > 0) q = q.Where(l => l.Storage != null && storages.Contains(l.Storage));

        var processors = SplitCsv(query.Processor);
        if (processors.Count > 0) q = q.Where(l => l.Processor != null && processors.Contains(l.Processor));

        var conditions = SplitCsv(query.Condition);
        if (conditions.Count > 0) q = q.Where(l => conditions.Contains(l.Condition));

        var materials = SplitCsv(query.Material);
        if (materials.Count > 0) q = q.Where(l => l.Material != null && materials.Contains(l.Material));

        var furnitureTypes = SplitCsv(query.FurnitureType);
        if (furnitureTypes.Count > 0) q = q.Where(l => l.FurnitureType != null && furnitureTypes.Contains(l.FurnitureType));

        var engineCCs = SplitCsv(query.EngineCC);
        if (engineCCs.Count > 0) q = q.Where(l => l.EngineCC != null && engineCCs.Contains(l.EngineCC));

        var driveTypes = SplitCsv(query.DriveType);
        if (driveTypes.Count > 0) q = q.Where(l => l.DriveType != null && driveTypes.Contains(l.DriveType));

        var kmsDrivens = SplitCsv(query.KmsDriven);
        if (kmsDrivens.Count > 0) q = q.Where(l => l.KmsDriven != null && kmsDrivens.Contains(l.KmsDriven));

        var cycleTypes = SplitCsv(query.CycleType);
        if (cycleTypes.Count > 0) q = q.Where(l => l.CycleType != null && cycleTypes.Contains(l.CycleType));

        var wheelSizes = SplitCsv(query.WheelSize);
        if (wheelSizes.Count > 0) q = q.Where(l => l.WheelSize != null && wheelSizes.Contains(l.WheelSize));

        var applianceTypes = SplitCsv(query.ApplianceType);
        if (applianceTypes.Count > 0) q = q.Where(l => l.ApplianceType != null && applianceTypes.Contains(l.ApplianceType));

        var capacities = SplitCsv(query.Capacity);
        if (capacities.Count > 0) q = q.Where(l => l.Capacity != null && capacities.Contains(l.Capacity));

        var energyRatings = SplitCsv(query.EnergyRating);
        if (energyRatings.Count > 0) q = q.Where(l => l.EnergyRating != null && energyRatings.Contains(l.EnergyRating));

        var deviceTypes = SplitCsv(query.DeviceType);
        if (deviceTypes.Count > 0) q = q.Where(l => l.DeviceType != null && deviceTypes.Contains(l.DeviceType));

        var connectivities = SplitCsv(query.Connectivity);
        if (connectivities.Count > 0) q = q.Where(l => l.Connectivity != null && connectivities.Contains(l.Connectivity));

        var salaryPeriods = SplitCsv(query.SalaryPeriod);
        if (salaryPeriods.Count > 0) q = q.Where(l => l.SalaryPeriod != null && salaryPeriods.Contains(l.SalaryPeriod));

        var jobTypes = SplitCsv(query.JobType);
        if (jobTypes.Count > 0) q = q.Where(l => l.JobType != null && jobTypes.Contains(l.JobType));

        var recruiterStatuses = SplitCsv(query.RecruiterStatus);
        if (recruiterStatuses.Count > 0) q = q.Where(l => l.RecruiterStatus != null && recruiterStatuses.Contains(l.RecruiterStatus));

        var genderFits = SplitCsv(query.GenderFit);
        if (genderFits.Count > 0) q = q.Where(l => l.GenderFit != null && genderFits.Contains(l.GenderFit));

        var sizes = SplitCsv(query.Size);
        if (sizes.Count > 0) q = q.Where(l => l.Size != null && sizes.Contains(l.Size));

        var popularInterests = SplitCsv(query.PopularInterest);
        if (popularInterests.Count > 0) q = q.Where(l => l.PopularInterest != null && popularInterests.Contains(l.PopularInterest));

        var itemTypes = SplitCsv(query.ItemType);
        if (itemTypes.Count > 0) q = q.Where(l => l.ItemType != null && itemTypes.Contains(l.ItemType));

        var owners = SplitCsv(query.Owners);
        if (owners.Count > 0) q = q.Where(l => l.Owners != null && owners.Contains(l.Owners));

        var petTypes = SplitCsv(query.PetType);
        if (petTypes.Count > 0) q = q.Where(l => l.PetType != null && petTypes.Contains(l.PetType));

        var petAgeGroups = SplitCsv(query.PetAgeGroup);
        if (petAgeGroups.Count > 0) q = q.Where(l => l.PetAgeGroup != null && petAgeGroups.Contains(l.PetAgeGroup));

        var petHealths = SplitCsv(query.PetHealth);
        if (petHealths.Count > 0) q = q.Where(l => l.PetHealth != null && petHealths.Contains(l.PetHealth));

        var vehicleTypes = SplitCsv(query.VehicleType);
        if (vehicleTypes.Count > 0) q = q.Where(l => l.VehicleType != null && vehicleTypes.Contains(l.VehicleType));

        var batteryTypes = SplitCsv(query.BatteryType);
        if (batteryTypes.Count > 0) q = q.Where(l => l.BatteryType != null && batteryTypes.Contains(l.BatteryType));

        var verificationPermits = SplitCsv(query.VerificationPermits);
        if (verificationPermits.Count > 0) q = q.Where(l => l.VerificationPermits != null && verificationPermits.Contains(l.VerificationPermits));

        var rentalDurations = SplitCsv(query.RentalDuration);
        if (rentalDurations.Count > 0) q = q.Where(l => l.RentalDuration != null && rentalDurations.Contains(l.RentalDuration));

        var transmissionFuels = SplitCsv(query.TransmissionFuel);
        if (transmissionFuels.Count > 0) q = q.Where(l => l.TransmissionFuel != null && transmissionFuels.Contains(l.TransmissionFuel));

        if (!string.IsNullOrWhiteSpace(query.Q))
        {
            var term = query.Q.Trim().ToLowerInvariant();
            q = q.Where(l =>
                l.Title.ToLower().Contains(term) ||
                (l.Brand != null && l.Brand.ToLower().Contains(term)) ||
                l.SubCategory.ToLower().Contains(term) ||
                l.CategoryPage.ToLower().Contains(term) ||
                (l.SpecsLine != null && l.SpecsLine.ToLower().Contains(term)) ||
                l.Location.ToLower().Contains(term) ||
                l.Description.ToLower().Contains(term));
        }

        q = query.SortBy switch
        {
            "price_asc" => q.OrderBy(l => (double)l.Price),
            "price_desc" => q.OrderByDescending(l => (double)l.Price),
            _ => q.OrderByDescending(l => l.Timestamp)
        };

        var totalCount = await q.CountAsync();
        var page = Math.Max(1, query.Page);
        var pageSize = Math.Clamp(query.PageSize, 1, 1000);

        var items = await q
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(l => new ListingDto
            {
                Id = l.Id,
                Title = l.Title,
                Price = l.Price,
                PriceSuffix = l.PriceSuffix,
                SalaryRangeText = l.SalaryRangeText,
                SalaryPeriod = l.SalaryPeriod,
                JobType = l.JobType,
                RecruiterStatus = l.RecruiterStatus,
                GenderFit = l.GenderFit,
                Size = l.Size,
                PopularInterest = l.PopularInterest,
                ItemType = l.ItemType,
                Owners = l.Owners,
                PetType = l.PetType,
                PetAgeGroup = l.PetAgeGroup,
                PetHealth = l.PetHealth,
                VehicleType = l.VehicleType,
                BatteryType = l.BatteryType,
                VerificationPermits = l.VerificationPermits,
                RentalDuration = l.RentalDuration,
                TransmissionFuel = l.TransmissionFuel,
                SeatingCapacity = l.SeatingCapacity,
                CategoryPage = l.CategoryPage,
                SubCategory = l.SubCategory,
                Brand = l.Brand,
                Year = l.Year,
                FuelType = l.FuelType,
                Transmission = l.Transmission,
                Storage = l.Storage,
                Processor = l.Processor,
                Condition = l.Condition,
                Material = l.Material,
                FurnitureType = l.FurnitureType,
                EngineCC = l.EngineCC,
                DriveType = l.DriveType,
                KmsDriven = l.KmsDriven,
                CycleType = l.CycleType,
                WheelSize = l.WheelSize,
                ApplianceType = l.ApplianceType,
                Capacity = l.Capacity,
                EnergyRating = l.EnergyRating,
                DeviceType = l.DeviceType,
                Connectivity = l.Connectivity,
                SpecsLine = l.SpecsLine,
                Location = l.Location,
                Area = l.Area,
                City = l.City,
                DateLabel = l.DateLabel,
                Timestamp = l.Timestamp,
                Featured = l.Featured,
                VerifiedUser = l.VerifiedUser,
                Elite = l.Elite,
                ShowCallIcon = l.ShowCallIcon,
                Image = l.Image,
                Photos = new List<string>(),
                Description = l.Description,
                SellerName = l.SellerName,
                SellerSince = l.SellerSince,
                HomeSection = l.HomeSection
            })
            .ToListAsync();

        var categoryCounts = await _db.Listings
            .AsNoTracking()
            .GroupBy(l => l.CategoryPage)
            .Select(g => new { Category = g.Key, Count = g.Count() })
            .ToDictionaryAsync(x => x.Category, x => x.Count);

        var response = new PagedListingsResponse
        {
            Items = items,
            TotalCount = totalCount,
            Page = page,
            PageSize = pageSize,
            CategoryCounts = categoryCounts
        };

        _cache.Set(cacheKey, response, TimeSpan.FromSeconds(60));

        return Ok(response);
    }

    [HttpGet("home")]
    public async Task<ActionResult<HomeSectionsResponse>> GetHomeSections()
    {
        var all = await _db.Listings
            .AsNoTracking()
            .OrderByDescending(l => l.Timestamp)
            .ToListAsync();

        var electronics = all.Where(l => l.HomeSection == "electronics").Take(4).ToList();
        var vehicles = all.Where(l => l.HomeSection == "vehicles").Take(4).ToList();
        var furniture = all.Where(l => l.HomeSection == "furniture").Take(4).ToList();
        var rooms = all.Where(l => l.HomeSection == "rooms").Take(3).ToList();

        var shownIds = electronics
            .Concat(vehicles)
            .Concat(furniture)
            .Concat(rooms)
            .Select(l => l.Id)
            .ToHashSet();

        var fresh = all.Where(l => !shownIds.Contains(l.Id)).Take(12).ToList();

        return Ok(new HomeSectionsResponse
        {
            Electronics = electronics.Select(l => ToDto(l, false)).ToList(),
            Vehicles = vehicles.Select(l => ToDto(l, false)).ToList(),
            Furniture = furniture.Select(l => ToDto(l, false)).ToList(),
            Rooms = rooms.Select(l => ToDto(l, false)).ToList(),
            FreshRecommendations = fresh.Select(l => ToDto(l, false)).ToList()
        });
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ListingDto>> GetListingById(string id)
    {
        var item = await _db.Listings.AsNoTracking().FirstOrDefaultAsync(l => l.Id == id);
        if (item == null)
        {
            return NotFound(new { message = $"Listing '{id}' not found." });
        }

        return Ok(ToDto(item));
    }

    [HttpPost]
    public async Task<ActionResult<ListingDto>> CreateListing([FromBody] CreateListingRequest request)
    {
        var cat = request.CategoryPage.Trim().ToLowerInvariant();
        if (!CategoryCatalog.Categories.ContainsKey(cat))
        {
            return BadRequest(new { message = $"Unsupported category '{request.CategoryPage}'." });
        }

        var isJob = cat == "jobs";
        var isRental = cat == "rent-vehicle";
        var inCulture = new CultureInfo("en-IN");

        string? salaryRangeText = null;
        if (isJob)
        {
            salaryRangeText = request.SalaryTo.HasValue && request.SalaryTo.Value > request.Price
                ? $"₹ {request.Price.ToString("N0", inCulture)} - {request.SalaryTo.Value.ToString("N0", inCulture)}"
                : $"₹ {request.Price.ToString("N0", inCulture)}";
        }

        string? priceSuffix = isRental
            ? (request.RentalDuration == "Monthly / Lease" ? "/ mo" : "/ day")
            : cat == "rooms" && request.SubCategory.Contains("Rent", StringComparison.OrdinalIgnoreCase)
                ? "/ mo"
                : null;

        var chosenCondition = isJob
            ? "Urgent Hiring"
            : isRental
                ? "Sanitized & Ready"
                : request.Condition ?? "Like New / Mint";

        var yearVal = request.Year ?? 2024;
        var specsLine = cat switch
        {
            "cars" => $"{yearVal} · {(string.IsNullOrWhiteSpace(request.KmsDriven) ? "25,000 km" : request.KmsDriven)} · {request.FuelType ?? "Petrol"}",
            "jobs" => $"{request.JobType ?? "Full-Time"} · {request.SalaryPeriod ?? "Monthly"} · Zero Registration Fee",
            "rent-vehicle" => $"{yearVal} · {request.TransmissionFuel ?? "Diesel"} · {request.RentalDuration ?? "Daily Rental"}{(string.IsNullOrWhiteSpace(request.SeatingCapacity) ? "" : " · " + request.SeatingCapacity)}",
            _ => $"{(!string.IsNullOrWhiteSpace(request.Brand) ? request.Brand + " · " : "")}{chosenCondition}"
        };

        var photos = request.Photos?.Where(p => !string.IsNullOrWhiteSpace(p)).Take(20).ToList() ?? new();
        var primaryImage = photos.FirstOrDefault() ?? ResolveDefaultImage(cat, request.SubCategory);

        var listing = new Listing
        {
            Id = $"post-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}",
            Title = request.Title.Trim(),
            Price = request.Price,
            PriceSuffix = priceSuffix,
            SalaryRangeText = salaryRangeText,
            SalaryPeriod = isJob ? request.SalaryPeriod ?? "Monthly" : null,
            JobType = isJob ? request.JobType ?? "Full-Time" : null,
            RecruiterStatus = isJob ? "Verified Recruiter" : null,
            RentalDuration = isRental ? request.RentalDuration ?? "Daily Rental" : null,
            TransmissionFuel = isRental ? request.TransmissionFuel ?? "Diesel" : null,
            VerificationPermits = isRental || cat == "ev-autos" ? request.VerificationPermits : null,
            SeatingCapacity = isRental ? request.SeatingCapacity : null,
            VehicleType = cat == "ev-autos" ? request.VehicleType : null,
            BatteryType = cat == "ev-autos" ? request.BatteryType : null,
            PetType = cat == "pets" ? request.PetType : null,
            PetAgeGroup = cat == "pets" ? request.PetAgeGroup : null,
            PetHealth = cat == "pets" ? request.PetHealth : null,
            CategoryPage = cat,
            SubCategory = request.SubCategory == "Cars" ? "Hatchbacks & Sedans" : request.SubCategory.Trim(),
            Brand = request.Brand,
            Year = yearVal,
            FuelType = cat == "cars" ? request.FuelType : null,
            Transmission = cat == "cars" ? request.Transmission : null,
            Storage = cat == "laptops" || cat == "phones" ? request.Storage : null,
            Processor = cat == "laptops" ? request.Processor : null,
            KmsDriven = request.KmsDriven,
            Owners = cat == "cars" ? request.Owners : null,
            Size = cat == "fashion" ? request.Size : null,
            Condition = chosenCondition,
            SpecsLine = specsLine,
            Location = $"{request.Neighbourhood.Trim().ToUpperInvariant()}, {request.CityName.Trim().ToUpperInvariant()}",
            Area = request.Neighbourhood.Trim(),
            City = $"{request.CityName.Trim()}, {request.StateName.Trim()}",
            DateLabel = "JUST NOW",
            Timestamp = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(),
            VerifiedUser = true,
            Image = primaryImage,
            PhotosJson = JsonSerializer.Serialize(photos),
            Description = request.Description.Trim(),
            SellerName = request.SellerName.Trim(),
            SellerSince = isRental ? "Verified Fleet Operator" : "Member since 2026",
            SellerPhone = request.PhoneNumber
        };

        await _db.Listings.AddAsync(listing);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetListingById), new { id = listing.Id }, ToDto(listing));
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<ListingDto>> UpdateListing(string id, [FromBody] UpdateListingRequest request)
    {
        var existing = await _db.Listings.FirstOrDefaultAsync(l => l.Id == id);
        if (existing == null)
        {
            return NotFound(new { message = $"Listing '{id}' not found." });
        }

        if (!string.IsNullOrWhiteSpace(request.Title)) existing.Title = request.Title.Trim();
        if (!string.IsNullOrWhiteSpace(request.Description)) existing.Description = request.Description.Trim();
        if (request.Price.HasValue) existing.Price = request.Price.Value;
        if (!string.IsNullOrWhiteSpace(request.SubCategory)) existing.SubCategory = request.SubCategory.Trim();
        if (request.Brand != null) existing.Brand = request.Brand;
        if (request.Year.HasValue) existing.Year = request.Year.Value;
        if (!string.IsNullOrWhiteSpace(request.Condition)) existing.Condition = request.Condition;
        if (request.FuelType != null) existing.FuelType = request.FuelType;
        if (request.Transmission != null) existing.Transmission = request.Transmission;
        if (request.KmsDriven != null) existing.KmsDriven = request.KmsDriven;
        if (request.Owners != null) existing.Owners = request.Owners;
        if (request.RentalDuration != null) existing.RentalDuration = request.RentalDuration;
        if (request.TransmissionFuel != null) existing.TransmissionFuel = request.TransmissionFuel;
        if (request.VerificationPermits != null) existing.VerificationPermits = request.VerificationPermits;
        if (request.SeatingCapacity != null) existing.SeatingCapacity = request.SeatingCapacity;

        if (request.Photos != null)
        {
            var photos = request.Photos.Where(p => !string.IsNullOrWhiteSpace(p)).Take(20).ToList();
            existing.PhotosJson = JsonSerializer.Serialize(photos);
            if (photos.Count > 0)
            {
                existing.Image = photos[0];
            }
        }

        await _db.SaveChangesAsync();
        return Ok(ToDto(existing));
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteListing(string id)
    {
        var existing = await _db.Listings.FirstOrDefaultAsync(l => l.Id == id);
        if (existing == null)
        {
            return NotFound();
        }

        _db.Listings.Remove(existing);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpPost("suggest-copy")]
    public ActionResult<SuggestCopyResponse> SuggestAdCopy([FromBody] SuggestCopyRequest req)
    {
        var cat = (req.CategoryPage ?? "cars").Trim().ToLowerInvariant();
        var year = req.Year ?? 2024;
        var cond = string.IsNullOrWhiteSpace(req.Condition) ? "Like New / Mint" : req.Condition;

        string title;
        string description;

        switch (cat)
        {
            case "cars":
            {
                var brand = string.IsNullOrWhiteSpace(req.Brand) ? "Maruti Suzuki" : req.Brand;
                var fuel = req.FuelType ?? "Petrol";
                var trans = req.Transmission ?? "Manual";
                var owners = req.Owners ?? "1st";
                var kms = string.IsNullOrWhiteSpace(req.KmsDriven) ? "28,000 km" : $"{req.KmsDriven} km";
                title = $"{brand} {year} {fuel} {trans} ({owners} Owner)";
                description = $"Well-maintained {year} {brand} ({fuel}, {trans}) driven {kms}. {owners} owner vehicle with clean service record, chilled AC, and valid papers in {req.CityName}.";
                break;
            }
            case "jobs":
            {
                var jt = req.JobType ?? "Full-Time";
                var sp = req.SalaryPeriod ?? "Monthly";
                title = $"{req.SubCategory} - {jt} Opening in {req.CityName}";
                description = $"Hiring immediately for {req.SubCategory} ({jt}) in {req.CityName}. {sp} payout, zero registration fee, and instant joining for verified candidates.";
                break;
            }
            case "rent-vehicle":
            {
                var defaultModel = req.SubCategory == "Rent-BUSES"
                    ? "Force Urbania / Traveller"
                    : req.SubCategory == "Rent-AUTOS"
                        ? "Bajaj Maxima / Compact Auto"
                        : "Toyota Innova Crysta / Hycross";
                var model = string.IsNullOrWhiteSpace(req.Brand) ? defaultModel : req.Brand;
                var duration = req.RentalDuration ?? "Daily Rental";
                var tf = req.TransmissionFuel ?? "Diesel";
                var permits = req.VerificationPermits ?? "Verified Fleet Operator";
                var seats = string.IsNullOrWhiteSpace(req.SeatingCapacity)
                    ? (req.SubCategory == "Rent-BUSES" ? "17-Seater AC" : req.SubCategory == "Rent-AUTOS" ? "3+1 Commercial" : "7-Seater SUV")
                    : req.SeatingCapacity;
                title = $"{model} for Rent ({duration} · {seats})";
                description = $"{year} {model} ({tf}, {seats}) available for {duration} in {req.CityName}. {permits}. Clean, sanitized, and ready for immediate booking.";
                break;
            }
            case "ev-autos":
            {
                var brand = string.IsNullOrWhiteSpace(req.Brand) ? "Mahindra Electric" : req.Brand;
                var kms = string.IsNullOrWhiteSpace(req.KmsDriven) ? "12,000 km" : $"{req.KmsDriven} km";
                title = $"{brand} {req.SubCategory} ({year}) - Permit Ready";
                description = $"Well-maintained {year} {brand} ({req.SubCategory}) driven {kms}. Strong battery backup, commercial permit ready with valid fitness & charger in {req.CityName}.";
                break;
            }
            case "pets":
            {
                var breed = string.IsNullOrWhiteSpace(req.Brand) ? "Golden Retriever" : req.Brand;
                title = $"{breed} - {req.SubCategory} ({cond})";
                description = $"Healthy, playful {breed} ({req.SubCategory}) in {req.CityName}. Dewormed, vaccinated with vet health card, and raised in a clean home environment.";
                break;
            }
            default:
            {
                var brandPrefix = string.IsNullOrWhiteSpace(req.Brand) ? "" : $"{req.Brand} ";
                title = $"{brandPrefix}{req.SubCategory} ({cond})";
                description = $"{req.SubCategory} in {cond} condition located in {req.CityName}. Well maintained, genuine listing, direct inspection welcome.";
                break;
            }
        }

        if (title.Length > 70) title = title[..70];

        return Ok(new SuggestCopyResponse
        {
            Title = title,
            Description = description
        });
    }

    private static List<string> SplitCsv(string? csv)
    {
        if (string.IsNullOrWhiteSpace(csv)) return new();
        return csv.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).ToList();
    }

    private static string ResolveDefaultImage(string categoryPage, string subCategory)
    {
        return categoryPage switch
        {
            "cars" => "/assets/images/car_white_hatchback_1794766452172.jpg",
            "motorcycles" => "/assets/images/moto_classic_cruiser_1794766456999.jpg",
            "phones" => "/assets/images/phone_flagship_titanium_1794766454234.jpg",
            "laptops" => "/assets/laptops/macbook_air_m2.jpg",
            "furniture" => "/assets/images/furniture_velvet_sofa_1794766454425.jpg",
            "bicycles" => "/assets/images/cycle_mountain_road_1794766457179.jpg",
            "appliances" => "/assets/images/appliance_fridge_washer_1794766456978.jpg",
            "electronics" => "/assets/images/electronics_drone_watch_tv_1794766456875.jpg",
            "rooms" => "/assets/images/realestate_apartment_plot_1794766457816.jpg",
            "jobs" => "/assets/images/job_office_work_1794768950742.jpg",
            "fashion" => "/assets/images/fashion_streetwear_sneakers_1794768950440.jpg",
            "hobbies" => "/assets/images/hobby_guitar_music_1794768950335.jpg",
            "pets" => "/assets/images/pet_golden_puppy_1794834611358.jpg",
            "ev-autos" => "/assets/images/ev_passenger_auto_1794835431980.jpg",
            "rent-vehicle" => subCategory switch
            {
                "Rent-BUSES" => "/assets/images/rent_tempo_traveller_1794844182905.jpg",
                "Rent-AUTOS" => "/assets/images/rent_cng_passenger_auto_1794844183937.jpg",
                _ => "/assets/images/rent_suv_innova_crysta_1794844182225.jpg"
            },
            _ => "/assets/images/car_white_hatchback_1794766452172.jpg"
        };
    }

    public static ListingDto ToDto(Listing l, bool includePhotos = true)
    {
        List<string> photos;
        if (includePhotos)
        {
            try
            {
                photos = JsonSerializer.Deserialize<List<string>>(l.PhotosJson) ?? new();
            }
            catch
            {
                photos = new();
            }
        }
        else
        {
            photos = new();
        }

        return new ListingDto
        {
            Id = l.Id,
            Title = l.Title,
            Price = l.Price,
            PriceSuffix = l.PriceSuffix,
            SalaryRangeText = l.SalaryRangeText,
            SalaryPeriod = l.SalaryPeriod,
            JobType = l.JobType,
            RecruiterStatus = l.RecruiterStatus,
            GenderFit = l.GenderFit,
            Size = l.Size,
            PopularInterest = l.PopularInterest,
            ItemType = l.ItemType,
            Owners = l.Owners,
            PetType = l.PetType,
            PetAgeGroup = l.PetAgeGroup,
            PetHealth = l.PetHealth,
            VehicleType = l.VehicleType,
            BatteryType = l.BatteryType,
            VerificationPermits = l.VerificationPermits,
            RentalDuration = l.RentalDuration,
            TransmissionFuel = l.TransmissionFuel,
            SeatingCapacity = l.SeatingCapacity,
            CategoryPage = l.CategoryPage,
            SubCategory = l.SubCategory,
            Brand = l.Brand,
            Year = l.Year,
            FuelType = l.FuelType,
            Transmission = l.Transmission,
            Storage = l.Storage,
            Processor = l.Processor,
            Condition = l.Condition,
            Material = l.Material,
            FurnitureType = l.FurnitureType,
            EngineCC = l.EngineCC,
            DriveType = l.DriveType,
            KmsDriven = l.KmsDriven,
            CycleType = l.CycleType,
            WheelSize = l.WheelSize,
            ApplianceType = l.ApplianceType,
            Capacity = l.Capacity,
            EnergyRating = l.EnergyRating,
            DeviceType = l.DeviceType,
            Connectivity = l.Connectivity,
            SpecsLine = l.SpecsLine,
            Location = l.Location,
            Area = l.Area,
            City = l.City,
            DateLabel = l.DateLabel,
            Timestamp = l.Timestamp,
            Featured = l.Featured,
            VerifiedUser = l.VerifiedUser,
            Elite = l.Elite,
            ShowCallIcon = l.ShowCallIcon,
            Image = l.Image,
            Photos = photos,
            Description = l.Description,
            SellerName = l.SellerName,
            SellerSince = l.SellerSince,
            HomeSection = l.HomeSection
        };
    }
}
