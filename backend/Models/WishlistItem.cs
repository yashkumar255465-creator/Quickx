using System.ComponentModel.DataAnnotations;

namespace Quickx.Api.Models;

public class WishlistItem
{
    [Key]
    public int Id { get; set; }

    [Required]
    [MaxLength(64)]
    public string UserId { get; set; } = "bikram-k";

    [Required]
    [MaxLength(64)]
    public string ListingId { get; set; } = string.Empty;

    public Listing? Listing { get; set; }

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}
