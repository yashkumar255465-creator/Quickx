using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Quickx.Api.Data;
using Quickx.Api.DTOs;
using Quickx.Api.Models;

namespace Quickx.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WishlistController : ControllerBase
{
    private readonly QuickxDbContext _db;

    public WishlistController(QuickxDbContext db)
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
    public async Task<ActionResult<object>> GetWishlist()
    {
        var userId = ResolveUserId();
        var entries = await _db.WishlistItems
            .AsNoTracking()
            .Include(w => w.Listing)
            .Where(w => w.UserId == userId && w.Listing != null)
            .OrderByDescending(w => w.CreatedAtUtc)
            .ToListAsync();

        var items = entries.Select(w => ListingsController.ToDto(w.Listing!)).ToList();
        var ids = items.Select(i => i.Id).ToList();

        return Ok(new { listingIds = ids, items });
    }

    [HttpPost("{listingId}/toggle")]
    public async Task<ActionResult<object>> ToggleWishlist(string listingId)
    {
        var userId = ResolveUserId();
        var listingExists = await _db.Listings.AnyAsync(l => l.Id == listingId);
        if (!listingExists)
        {
            return NotFound(new { message = $"Listing '{listingId}' not found." });
        }

        var existing = await _db.WishlistItems
            .FirstOrDefaultAsync(w => w.UserId == userId && w.ListingId == listingId);

        bool saved;
        if (existing != null)
        {
            _db.WishlistItems.Remove(existing);
            saved = false;
        }
        else
        {
            await _db.WishlistItems.AddAsync(new WishlistItem
            {
                UserId = userId,
                ListingId = listingId
            });
            saved = true;
        }

        await _db.SaveChangesAsync();

        var ids = await _db.WishlistItems
            .AsNoTracking()
            .Where(w => w.UserId == userId)
            .Select(w => w.ListingId)
            .ToListAsync();

        return Ok(new { saved, listingIds = ids });
    }

    [HttpDelete("{listingId}")]
    public async Task<IActionResult> RemoveWishlist(string listingId)
    {
        var userId = ResolveUserId();
        var existing = await _db.WishlistItems
            .FirstOrDefaultAsync(w => w.UserId == userId && w.ListingId == listingId);

        if (existing != null)
        {
            _db.WishlistItems.Remove(existing);
            await _db.SaveChangesAsync();
        }

        return NoContent();
    }
}
