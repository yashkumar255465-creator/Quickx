namespace Quickx.Api.DTOs;

public class UserProfileDto
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public string Location { get; set; } = string.Empty;
    public string? Bio { get; set; }
    public string AvatarUrl { get; set; } = string.Empty;
    public string MemberSince { get; set; } = string.Empty;
    public bool IsVerified { get; set; }
    public bool IsEliteBuyer { get; set; }
    public bool IsEliteSeller { get; set; }
    public int ActiveAdsCount { get; set; }
    public int WishlistCount { get; set; }
    public int ChatThreadsCount { get; set; }
}

public class UpdateUserProfileRequest
{
    public string? Name { get; set; }
    public string? Email { get; set; }
    public string? PhoneNumber { get; set; }
    public string? Location { get; set; }
    public string? Bio { get; set; }
    public string? AvatarUrl { get; set; }
    public bool? IsEliteBuyer { get; set; }
    public bool? IsEliteSeller { get; set; }
}

public class UploadAvatarRequest
{
    public IFormFile? File { get; set; }
}
