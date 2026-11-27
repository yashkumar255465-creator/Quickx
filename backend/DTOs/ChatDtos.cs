using System.ComponentModel.DataAnnotations;

namespace Quickx.Api.DTOs;

public class ChatMessageDto
{
    public string Id { get; set; } = string.Empty;
    public string Sender { get; set; } = "buyer";
    public string Text { get; set; } = string.Empty;
    public string Time { get; set; } = string.Empty;
    public decimal? OfferAmount { get; set; }
}

public class ChatThreadDto
{
    public string ListingId { get; set; } = string.Empty;
    public string ListingTitle { get; set; } = string.Empty;
    public decimal ListingPrice { get; set; }
    public string ListingImage { get; set; } = string.Empty;
    public string SellerName { get; set; } = string.Empty;
    public List<ChatMessageDto> Messages { get; set; } = new();
}

public class StartChatRequest
{
    [Required]
    public string ListingId { get; set; } = string.Empty;

    public string? InitialMessage { get; set; }
    public decimal? OfferAmount { get; set; }
}

public class SendChatMessageRequest
{
    [Required]
    [MaxLength(2000)]
    public string Text { get; set; } = string.Empty;

    public decimal? OfferAmount { get; set; }
}
