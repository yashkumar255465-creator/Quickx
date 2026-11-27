using System.ComponentModel.DataAnnotations;

namespace Quickx.Api.DTOs;

public class ListingQueryParams
{
    public string? CategoryPage { get; set; }
    public string? SubCategory { get; set; }
    public string? City { get; set; }
    public string? Area { get; set; }
    public string? Q { get; set; }

    public decimal? MinBudget { get; set; }
    public decimal? MaxBudget { get; set; }
    public string? Brands { get; set; } // comma-separated
    public int? MinYear { get; set; }
    public int? MaxYear { get; set; }

    // Extra category-specific filters (comma-separated supported)
    public string? FuelType { get; set; }
    public string? Transmission { get; set; }
    public string? Storage { get; set; }
    public string? Processor { get; set; }
    public string? Condition { get; set; }
    public string? Material { get; set; }
    public string? FurnitureType { get; set; }
    public string? EngineCC { get; set; }
    public string? DriveType { get; set; }
    public string? KmsDriven { get; set; }
    public string? CycleType { get; set; }
    public string? WheelSize { get; set; }
    public string? ApplianceType { get; set; }
    public string? Capacity { get; set; }
    public string? EnergyRating { get; set; }
    public string? DeviceType { get; set; }
    public string? Connectivity { get; set; }
    public string? SalaryPeriod { get; set; }
    public string? JobType { get; set; }
    public string? RecruiterStatus { get; set; }
    public string? GenderFit { get; set; }
    public string? Size { get; set; }
    public string? PopularInterest { get; set; }
    public string? ItemType { get; set; }
    public string? Owners { get; set; }
    public string? PetType { get; set; }
    public string? PetAgeGroup { get; set; }
    public string? PetHealth { get; set; }
    public string? VehicleType { get; set; }
    public string? BatteryType { get; set; }
    public string? VerificationPermits { get; set; }
    public string? RentalDuration { get; set; }
    public string? TransmissionFuel { get; set; }

    public string SortBy { get; set; } = "date_desc"; // date_desc | price_asc | price_desc
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 24;
}

public class ListingDto
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public string? PriceSuffix { get; set; }
    public string? SalaryRangeText { get; set; }
    public string? SalaryPeriod { get; set; }
    public string? JobType { get; set; }
    public string? RecruiterStatus { get; set; }
    public string? GenderFit { get; set; }
    public string? Size { get; set; }
    public string? PopularInterest { get; set; }
    public string? ItemType { get; set; }
    public string? Owners { get; set; }
    public string? PetType { get; set; }
    public string? PetAgeGroup { get; set; }
    public string? PetHealth { get; set; }
    public string? VehicleType { get; set; }
    public string? BatteryType { get; set; }
    public string? VerificationPermits { get; set; }
    public string? RentalDuration { get; set; }
    public string? TransmissionFuel { get; set; }
    public string? SeatingCapacity { get; set; }
    public string CategoryPage { get; set; } = string.Empty;
    public string SubCategory { get; set; } = string.Empty;
    public string? Brand { get; set; }
    public int? Year { get; set; }
    public string? FuelType { get; set; }
    public string? Transmission { get; set; }
    public string? Storage { get; set; }
    public string? Processor { get; set; }
    public string Condition { get; set; } = string.Empty;
    public string? Material { get; set; }
    public string? FurnitureType { get; set; }
    public string? EngineCC { get; set; }
    public string? DriveType { get; set; }
    public string? KmsDriven { get; set; }
    public string? CycleType { get; set; }
    public string? WheelSize { get; set; }
    public string? ApplianceType { get; set; }
    public string? Capacity { get; set; }
    public string? EnergyRating { get; set; }
    public string? DeviceType { get; set; }
    public string? Connectivity { get; set; }
    public string? SpecsLine { get; set; }
    public string Location { get; set; } = string.Empty;
    public string Area { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string DateLabel { get; set; } = string.Empty;
    public long Timestamp { get; set; }
    public bool Featured { get; set; }
    public bool VerifiedUser { get; set; }
    public bool Elite { get; set; }
    public bool ShowCallIcon { get; set; }
    public string Image { get; set; } = string.Empty;
    public List<string> Photos { get; set; } = new();
    public string Description { get; set; } = string.Empty;
    public string SellerName { get; set; } = string.Empty;
    public string SellerSince { get; set; } = string.Empty;
    public string? HomeSection { get; set; }
}

public class PagedListingsResponse
{
    public List<ListingDto> Items { get; set; } = new();
    public int TotalCount { get; set; }
    public int Page { get; set; }
    public int PageSize { get; set; }
    public Dictionary<string, int> CategoryCounts { get; set; } = new();
}

public class HomeSectionsResponse
{
    public List<ListingDto> Electronics { get; set; } = new();
    public List<ListingDto> Vehicles { get; set; } = new();
    public List<ListingDto> Furniture { get; set; } = new();
    public List<ListingDto> Rooms { get; set; } = new();
    public List<ListingDto> FreshRecommendations { get; set; } = new();
}

public class CreateListingRequest
{
    [Required]
    public string CategoryPage { get; set; } = string.Empty;

    [Required]
    public string SubCategory { get; set; } = string.Empty;

    [Required]
    [MaxLength(70)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [MaxLength(4096)]
    public string Description { get; set; } = string.Empty;

    [Range(1, 100000000)]
    public decimal Price { get; set; }

    public decimal? SalaryTo { get; set; }
    public string? SalaryPeriod { get; set; }
    public string? JobType { get; set; }

    public string? Brand { get; set; }
    public int? Year { get; set; }
    public string? FuelType { get; set; }
    public string? Transmission { get; set; }
    public string? KmsDriven { get; set; }
    public string? Owners { get; set; }
    public string? Condition { get; set; }
    public string? Size { get; set; }

    // Rent-Vehicle fields
    public string? RentalDuration { get; set; }
    public string? TransmissionFuel { get; set; }
    public string? VerificationPermits { get; set; }
    public string? SeatingCapacity { get; set; }

    // EV Autos / Pets extras
    public string? VehicleType { get; set; }
    public string? BatteryType { get; set; }
    public string? PetType { get; set; }
    public string? PetAgeGroup { get; set; }
    public string? PetHealth { get; set; }
    public string? Storage { get; set; }
    public string? Processor { get; set; }

    // Location & Seller
    [Required]
    public string StateName { get; set; } = "Odisha";

    [Required]
    public string CityName { get; set; } = "Bhubaneshwar";

    [Required]
    public string Neighbourhood { get; set; } = string.Empty;

    [Required]
    [MaxLength(30)]
    public string SellerName { get; set; } = "Yash";

    public string? PhoneNumber { get; set; }

    [MaxLength(20)]
    public List<string> Photos { get; set; } = new();
}

public class UpdateListingRequest
{
    [MaxLength(70)]
    public string? Title { get; set; }

    [MaxLength(4096)]
    public string? Description { get; set; }

    [Range(1, 100000000)]
    public decimal? Price { get; set; }

    public string? SubCategory { get; set; }
    public string? Brand { get; set; }
    public int? Year { get; set; }
    public string? Condition { get; set; }
    public string? FuelType { get; set; }
    public string? Transmission { get; set; }
    public string? KmsDriven { get; set; }
    public string? Owners { get; set; }
    public string? RentalDuration { get; set; }
    public string? TransmissionFuel { get; set; }
    public string? VerificationPermits { get; set; }
    public string? SeatingCapacity { get; set; }
    public List<string>? Photos { get; set; }
}

public class SuggestCopyRequest
{
    public string CategoryPage { get; set; } = "cars";
    public string SubCategory { get; set; } = string.Empty;
    public string? Brand { get; set; }
    public int? Year { get; set; }
    public string? FuelType { get; set; }
    public string? Transmission { get; set; }
    public string? KmsDriven { get; set; }
    public string? Owners { get; set; }
    public string? Condition { get; set; }
    public string? Size { get; set; }
    public string? SalaryPeriod { get; set; }
    public string? JobType { get; set; }
    public string? RentalDuration { get; set; }
    public string? TransmissionFuel { get; set; }
    public string? VerificationPermits { get; set; }
    public string? SeatingCapacity { get; set; }
    public string CityName { get; set; } = "Bhubaneshwar";
}

public class SuggestCopyResponse
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
}
