using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Quickx.Api.Models;

public class Listing
{
    [Key]
    [MaxLength(64)]
    public string Id { get; set; } = string.Empty;

    [Required]
    [MaxLength(120)]
    public string Title { get; set; } = string.Empty;

    [Column(TypeName = "decimal(18,2)")]
    public decimal Price { get; set; }

    [MaxLength(24)]
    public string? PriceSuffix { get; set; }

    [MaxLength(64)]
    public string? SalaryRangeText { get; set; }

    [MaxLength(32)]
    public string? SalaryPeriod { get; set; }

    [MaxLength(48)]
    public string? JobType { get; set; }

    [MaxLength(64)]
    public string? RecruiterStatus { get; set; }

    [MaxLength(32)]
    public string? GenderFit { get; set; }

    [MaxLength(32)]
    public string? Size { get; set; }

    [MaxLength(64)]
    public string? PopularInterest { get; set; }

    [MaxLength(64)]
    public string? ItemType { get; set; }

    [MaxLength(24)]
    public string? Owners { get; set; }

    [MaxLength(64)]
    public string? PetType { get; set; }

    [MaxLength(64)]
    public string? PetAgeGroup { get; set; }

    [MaxLength(64)]
    public string? PetHealth { get; set; }

    [MaxLength(64)]
    public string? VehicleType { get; set; }

    [MaxLength(64)]
    public string? BatteryType { get; set; }

    [MaxLength(80)]
    public string? VerificationPermits { get; set; }

    [MaxLength(64)]
    public string? RentalDuration { get; set; }

    [MaxLength(64)]
    public string? TransmissionFuel { get; set; }

    [MaxLength(64)]
    public string? SeatingCapacity { get; set; }

    [Required]
    [MaxLength(32)]
    public string CategoryPage { get; set; } = string.Empty;

    [Required]
    [MaxLength(80)]
    public string SubCategory { get; set; } = string.Empty;

    [MaxLength(80)]
    public string? Brand { get; set; }

    public int? Year { get; set; }

    [MaxLength(32)]
    public string? FuelType { get; set; }

    [MaxLength(32)]
    public string? Transmission { get; set; }

    [MaxLength(32)]
    public string? Storage { get; set; }

    [MaxLength(80)]
    public string? Processor { get; set; }

    [Required]
    [MaxLength(64)]
    public string Condition { get; set; } = string.Empty;

    [MaxLength(48)]
    public string? Material { get; set; }

    [MaxLength(64)]
    public string? FurnitureType { get; set; }

    [MaxLength(32)]
    public string? EngineCC { get; set; }

    [MaxLength(48)]
    public string? DriveType { get; set; }

    [MaxLength(48)]
    public string? KmsDriven { get; set; }

    [MaxLength(48)]
    public string? CycleType { get; set; }

    [MaxLength(32)]
    public string? WheelSize { get; set; }

    [MaxLength(64)]
    public string? ApplianceType { get; set; }

    [MaxLength(48)]
    public string? Capacity { get; set; }

    [MaxLength(32)]
    public string? EnergyRating { get; set; }

    [MaxLength(64)]
    public string? DeviceType { get; set; }

    [MaxLength(48)]
    public string? Connectivity { get; set; }

    [MaxLength(200)]
    public string? SpecsLine { get; set; }

    [Required]
    [MaxLength(120)]
    public string Location { get; set; } = string.Empty;

    [Required]
    [MaxLength(64)]
    public string Area { get; set; } = string.Empty;

    [Required]
    [MaxLength(80)]
    public string City { get; set; } = string.Empty;

    [Required]
    [MaxLength(32)]
    public string DateLabel { get; set; } = "TODAY";

    public long Timestamp { get; set; }

    public bool Featured { get; set; }
    public bool VerifiedUser { get; set; }
    public bool Elite { get; set; }
    public bool ShowCallIcon { get; set; }

    [Required]
    public string Image { get; set; } = string.Empty;

    /// <summary>
    /// JSON-serialized list of additional gallery image URLs (up to 20 photos from PostAdPage).
    /// </summary>
    public string PhotosJson { get; set; } = "[]";

    [Required]
    [MaxLength(4096)]
    public string Description { get; set; } = string.Empty;

    [Required]
    [MaxLength(64)]
    public string SellerName { get; set; } = string.Empty;

    [MaxLength(64)]
    public string SellerSince { get; set; } = "Member since 2026";

    [MaxLength(24)]
    public string? SellerPhone { get; set; }

    [MaxLength(24)]
    public string? HomeSection { get; set; }

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}
