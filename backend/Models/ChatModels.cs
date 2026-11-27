using System.ComponentModel.DataAnnotations;

namespace Quickx.Api.Models;

public class ChatThread
{
    [Key]
    public int Id { get; set; }

    [Required]
    [MaxLength(64)]
    public string UserId { get; set; } = "bikram-k";

    [Required]
    [MaxLength(64)]
    public string ListingId { get; set; } = string.Empty;

    [Required]
    [MaxLength(160)]
    public string ListingTitle { get; set; } = string.Empty;

    public decimal ListingPrice { get; set; }

    public string ListingImage { get; set; } = string.Empty;

    [Required]
    [MaxLength(64)]
    public string SellerName { get; set; } = string.Empty;

    public DateTime UpdatedAtUtc { get; set; } = DateTime.UtcNow;

    public List<ChatMessage> Messages { get; set; } = new();
}

public class ChatMessage
{
    [Key]
    [MaxLength(64)]
    public string Id { get; set; } = string.Empty;

    public int ChatThreadId { get; set; }
    public ChatThread? ChatThread { get; set; }

    [Required]
    [MaxLength(16)]
    public string Sender { get; set; } = "buyer"; // "buyer" | "seller"

    [Required]
    [MaxLength(2000)]
    public string Text { get; set; } = string.Empty;

    [Required]
    [MaxLength(32)]
    public string Time { get; set; } = string.Empty;

    public decimal? OfferAmount { get; set; }

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}
