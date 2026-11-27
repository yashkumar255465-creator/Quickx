using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Quickx.Api.Data;
using Quickx.Api.DTOs;
using Quickx.Api.Models;

namespace Quickx.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ChatsController : ControllerBase
{
    private readonly QuickxDbContext _db;

    public ChatsController(QuickxDbContext db)
    {
        _db = db;
    }

    private string ResolveUserId()
    {
        if (Request.Headers.TryGetValue("X-User-Id", out var val) && !string.IsNullOrWhiteSpace(val))
        {
            return val.ToString().Trim();
        }
        return "bikram-k";
    }

    [HttpGet]
    public async Task<ActionResult<List<ChatThreadDto>>> GetThreads()
    {
        var userId = ResolveUserId();
        var threads = await _db.ChatThreads
            .AsNoTracking()
            .Include(t => t.Messages.OrderBy(m => m.CreatedAtUtc))
            .Where(t => t.UserId == userId)
            .OrderByDescending(t => t.UpdatedAtUtc)
            .ToListAsync();

        return Ok(threads.Select(ToDto).ToList());
    }

    [HttpPost("start")]
    public async Task<ActionResult<ChatThreadDto>> StartOrAppendChat([FromBody] StartChatRequest request)
    {
        var userId = ResolveUserId();
        var listing = await _db.Listings.AsNoTracking().FirstOrDefaultAsync(l => l.Id == request.ListingId);
        if (listing == null)
        {
            return NotFound(new { message = $"Listing '{request.ListingId}' not found." });
        }

        var nowLabel = DateTime.Now.ToString("hh:mm tt");
        var thread = await _db.ChatThreads
            .Include(t => t.Messages)
            .FirstOrDefaultAsync(t => t.UserId == userId && t.ListingId == listing.Id);

        if (thread == null)
        {
            thread = new ChatThread
            {
                UserId = userId,
                ListingId = listing.Id,
                ListingTitle = listing.Title,
                ListingPrice = listing.Price,
                ListingImage = listing.Image,
                SellerName = listing.SellerName,
                UpdatedAtUtc = DateTime.UtcNow
            };
            await _db.ChatThreads.AddAsync(thread);

            if (!string.IsNullOrWhiteSpace(request.InitialMessage))
            {
                thread.Messages.Add(new ChatMessage
                {
                    Id = $"m-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}",
                    Sender = "buyer",
                    Text = request.InitialMessage.Trim(),
                    Time = nowLabel,
                    OfferAmount = request.OfferAmount
                });

                thread.Messages.Add(new ChatMessage
                {
                    Id = $"m-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + 1}",
                    Sender = "seller",
                    Text = $"Thanks for reaching out! \"{listing.Title}\" is available in {listing.Area}. When would you like to check it?",
                    Time = nowLabel
                });
            }
        }
        else if (!string.IsNullOrWhiteSpace(request.InitialMessage))
        {
            thread.Messages.Add(new ChatMessage
            {
                Id = $"m-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}",
                Sender = "buyer",
                Text = request.InitialMessage.Trim(),
                Time = nowLabel,
                OfferAmount = request.OfferAmount
            });
            thread.UpdatedAtUtc = DateTime.UtcNow;
        }

        await _db.SaveChangesAsync();
        return Ok(ToDto(thread));
    }

    [HttpPost("{listingId}/messages")]
    public async Task<ActionResult<ChatThreadDto>> SendMessage(
        string listingId,
        [FromBody] SendChatMessageRequest request)
    {
        var userId = ResolveUserId();
        var thread = await _db.ChatThreads
            .Include(t => t.Messages.OrderBy(m => m.CreatedAtUtc))
            .FirstOrDefaultAsync(t => t.UserId == userId && t.ListingId == listingId);

        if (thread == null)
        {
            return NotFound(new { message = $"Chat thread for listing '{listingId}' not found." });
        }

        thread.Messages.Add(new ChatMessage
        {
            Id = $"m-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}",
            Sender = "buyer",
            Text = request.Text.Trim(),
            Time = DateTime.Now.ToString("hh:mm tt"),
            OfferAmount = request.OfferAmount
        });
        thread.UpdatedAtUtc = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return Ok(ToDto(thread));
    }

    private static ChatThreadDto ToDto(ChatThread t) => new()
    {
        ListingId = t.ListingId,
        ListingTitle = t.ListingTitle,
        ListingPrice = t.ListingPrice,
        ListingImage = t.ListingImage,
        SellerName = t.SellerName,
        Messages = t.Messages.OrderBy(m => m.CreatedAtUtc).Select(m => new ChatMessageDto
        {
            Id = m.Id,
            Sender = m.Sender,
            Text = m.Text,
            Time = m.Time,
            OfferAmount = m.OfferAmount
        }).ToList()
    };
}
