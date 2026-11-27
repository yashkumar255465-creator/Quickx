using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Quickx.Api.Data;
using Quickx.Api.DTOs;
using Quickx.Api.Models;

namespace Quickx.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProfileController : ControllerBase
{
    private readonly QuickxDbContext _db;
    private readonly IWebHostEnvironment _env;

    private static readonly HashSet<string> AllowedAvatarExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".jpg", ".jpeg", ".png", ".webp"
    };

    public ProfileController(QuickxDbContext db, IWebHostEnvironment env)
    {
        _db = db;
        _env = env;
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
    public async Task<ActionResult<UserProfileDto>> GetProfile()
    {
        var userId = ResolveUserId();
        var profile = await _db.UserProfiles.FirstOrDefaultAsync(u => u.Id == userId);

        if (profile == null)
        {
            profile = new UserProfile
            {
                Id = userId,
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
            };
            await _db.UserProfiles.AddAsync(profile);
            await _db.SaveChangesAsync();
        }

        var activeAdsCount = await _db.Listings
            .AsNoTracking()
            .CountAsync(l => l.SellerName == profile.Name || l.SellerName == "Yash" || l.SellerName == "Amitav Mohanty");

        var wishlistCount = await _db.WishlistItems
            .AsNoTracking()
            .CountAsync(w => w.UserId == userId);

        var chatThreadsCount = await _db.ChatThreads
            .AsNoTracking()
            .CountAsync(c => c.UserId == userId);

        return Ok(new UserProfileDto
        {
            Id = profile.Id,
            Name = profile.Name,
            Email = profile.Email,
            PhoneNumber = profile.PhoneNumber,
            Location = profile.Location,
            Bio = profile.Bio,
            AvatarUrl = profile.AvatarUrl,
            MemberSince = profile.MemberSince,
            IsVerified = profile.IsVerified,
            IsEliteBuyer = profile.IsEliteBuyer,
            IsEliteSeller = profile.IsEliteSeller,
            ActiveAdsCount = activeAdsCount,
            WishlistCount = wishlistCount,
            ChatThreadsCount = chatThreadsCount
        });
    }

    [HttpPut]
    public async Task<ActionResult<UserProfileDto>> UpdateProfile([FromBody] UpdateUserProfileRequest req)
    {
        var userId = ResolveUserId();
        var profile = await _db.UserProfiles.FirstOrDefaultAsync(u => u.Id == userId);

        if (profile == null)
        {
            profile = new UserProfile { Id = userId };
            await _db.UserProfiles.AddAsync(profile);
        }

        if (!string.IsNullOrWhiteSpace(req.Name)) profile.Name = req.Name.Trim();
        if (!string.IsNullOrWhiteSpace(req.Email)) profile.Email = req.Email.Trim();
        if (!string.IsNullOrWhiteSpace(req.PhoneNumber)) profile.PhoneNumber = req.PhoneNumber.Trim();
        if (!string.IsNullOrWhiteSpace(req.Location)) profile.Location = req.Location.Trim();
        if (req.Bio != null) profile.Bio = req.Bio.Trim();
        if (!string.IsNullOrWhiteSpace(req.AvatarUrl)) profile.AvatarUrl = req.AvatarUrl.Trim();
        if (req.IsEliteBuyer.HasValue) profile.IsEliteBuyer = req.IsEliteBuyer.Value;
        if (req.IsEliteSeller.HasValue) profile.IsEliteSeller = req.IsEliteSeller.Value;
        profile.UpdatedAtUtc = DateTime.UtcNow;

        await _db.SaveChangesAsync();

        return await GetProfile();
    }

    [HttpPost("avatar")]
    [Consumes("multipart/form-data")]
    [RequestSizeLimit(15 * 1024 * 1024)]
    public async Task<ActionResult<UserProfileDto>> UploadAvatar([FromForm] UploadAvatarRequest req)
    {
        var file = req.File;
        if (file == null || file.Length == 0)
        {
            return BadRequest(new { message = "Please select an image file to upload as avatar." });
        }

        var ext = Path.GetExtension(file.FileName);
        if (string.IsNullOrWhiteSpace(ext) || !AllowedAvatarExtensions.Contains(ext))
        {
            return BadRequest(new { message = "Only .jpg, .jpeg, .png, and .webp profile images are supported." });
        }

        if (file.Length > 5 * 1024 * 1024)
        {
            return BadRequest(new { message = "Avatar file size cannot exceed 5 MB." });
        }

        var webRoot = _env.WebRootPath ?? Path.Combine(Directory.GetCurrentDirectory(), "wwwroot");
        var avatarsDir = Path.Combine(webRoot, "uploads", "avatars");
        Directory.CreateDirectory(avatarsDir);

        var fileName = $"avatar_{Guid.NewGuid():N}{ext.ToLowerInvariant()}";
        var savePath = Path.Combine(avatarsDir, fileName);

        await using (var stream = new FileStream(savePath, FileMode.Create))
        {
            await file.CopyToAsync(stream);
        }

        var avatarUrl = $"/uploads/avatars/{fileName}";

        var userId = ResolveUserId();
        var profile = await _db.UserProfiles.FirstOrDefaultAsync(u => u.Id == userId);
        if (profile == null)
        {
            profile = new UserProfile { Id = userId };
            await _db.UserProfiles.AddAsync(profile);
        }

        profile.AvatarUrl = avatarUrl;
        profile.UpdatedAtUtc = DateTime.UtcNow;
        await _db.SaveChangesAsync();

        return await GetProfile();
    }
}
