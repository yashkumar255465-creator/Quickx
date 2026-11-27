using Microsoft.AspNetCore.Mvc;

namespace Quickx.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UploadsController : ControllerBase
{
    private readonly IWebHostEnvironment _env;
    private static readonly HashSet<string> AllowedExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".jpg", ".jpeg", ".png", ".webp"
    };

    public UploadsController(IWebHostEnvironment env)
    {
        _env = env;
    }

    [HttpPost("photos")]
    [RequestSizeLimit(50 * 1024 * 1024)]
    public async Task<ActionResult<object>> UploadPhotos([FromForm] List<IFormFile> files)
    {
        if (files == null || files.Count == 0)
        {
            return BadRequest(new { message = "Please attach at least one image file." });
        }

        if (files.Count > 20)
        {
            return BadRequest(new { message = "Maximum 20 photos allowed per listing." });
        }

        var webRoot = _env.WebRootPath ?? Path.Combine(Directory.GetCurrentDirectory(), "wwwroot");
        var uploadDir = Path.Combine(webRoot, "uploads");
        Directory.CreateDirectory(uploadDir);

        var urls = new List<string>();
        foreach (var file in files)
        {
            var ext = Path.GetExtension(file.FileName);
            if (string.IsNullOrWhiteSpace(ext) || !AllowedExtensions.Contains(ext))
            {
                return BadRequest(new { message = $"Unsupported image type '{ext}'." });
            }

            if (file.Length > 5 * 1024 * 1024)
            {
                return BadRequest(new { message = $"File '{file.FileName}' exceeds 5 MB limit." });
            }

            var fileName = $"{Guid.NewGuid():N}{ext.ToLowerInvariant()}";
            var destPath = Path.Combine(uploadDir, fileName);

            await using var stream = System.IO.File.Create(destPath);
            await file.CopyToAsync(stream);

            urls.Add($"/uploads/{fileName}");
        }

        return Ok(new { urls });
    }
}
