using System.ComponentModel.DataAnnotations;

namespace Quickx.Api.Models;

public class UserProfile
{
    [Key]
    [MaxLength(64)]
    public string Id { get; set; } = "bikram-k";

    [Required]
    [MaxLength(80)]
    public string Name { get; set; } = "Yash K.";

    [MaxLength(120)]
    public string Email { get; set; } = "yash.quickx@example.com";

    [MaxLength(24)]
    public string PhoneNumber { get; set; } = "+91 98765 43210";

    [MaxLength(160)]
    public string Location { get; set; } = "Bhubaneshwar, Odisha";

    [MaxLength(500)]
    public string? Bio { get; set; } = "Classifieds member on Quickx India.";

    public string AvatarUrl { get; set; } = "/assets/user_avatar_default.png";

    [MaxLength(64)]
    public string MemberSince { get; set; } = "Member since 2026";

    public bool IsVerified { get; set; } = true;
    public bool IsEliteBuyer { get; set; } = true;
    public bool IsEliteSeller { get; set; } = false;

    public DateTime UpdatedAtUtc { get; set; } = DateTime.UtcNow;
}
