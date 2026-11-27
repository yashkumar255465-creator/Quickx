using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Quickx.Api.Data;
using Quickx.Api.DTOs;

namespace Quickx.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private readonly QuickxDbContext _db;

    public CategoriesController(QuickxDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<CategoryConfigDto>>> GetAllCategories()
    {
        var liveCounts = await _db.Listings
            .AsNoTracking()
            .GroupBy(l => l.CategoryPage)
            .Select(g => new { Category = g.Key, Count = g.Count() })
            .ToDictionaryAsync(x => x.Category, x => x.Count);

        var result = CategoryCatalog.Categories.Values.Select(cfg =>
            CloneWithLiveCount(cfg, liveCounts.TryGetValue(cfg.Id, out var c) ? c : 0));

        return Ok(result);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CategoryConfigDto>> GetCategoryById(string id)
    {
        var key = id.Trim().ToLowerInvariant();
        if (!CategoryCatalog.Categories.TryGetValue(key, out var cfg))
        {
            return NotFound(new { message = $"Category '{id}' not found." });
        }

        var count = await _db.Listings
            .AsNoTracking()
            .CountAsync(l => l.CategoryPage == key);

        return Ok(CloneWithLiveCount(cfg, count));
    }

    private static CategoryConfigDto CloneWithLiveCount(CategoryConfigDto cfg, int liveCount) => new()
    {
        Id = cfg.Id,
        NavLabel = cfg.NavLabel,
        Breadcrumb = cfg.Breadcrumb,
        H1Title = cfg.H1Title,
        Description = cfg.Description,
        AdsCountLabel = cfg.AdsCountLabel,
        SearchPlaceholder = cfg.SearchPlaceholder,
        ParentCategoryLabel = cfg.ParentCategoryLabel,
        SubCategoryHeading = cfg.SubCategoryHeading,
        SubCategories = cfg.SubCategories,
        BudgetSectionTitle = cfg.BudgetSectionTitle,
        BudgetMinDefault = cfg.BudgetMinDefault,
        BudgetMaxDefault = cfg.BudgetMaxDefault,
        BudgetHistogram = cfg.BudgetHistogram,
        BrandSectionTitle = cfg.BrandSectionTitle,
        Brands = cfg.Brands,
        ExtraFilterGroups = cfg.ExtraFilterGroups,
        PromoTitle = cfg.PromoTitle,
        PromoSubtitle = cfg.PromoSubtitle,
        PromoCta = cfg.PromoCta,
        PopularSearchesHeading = cfg.PopularSearchesHeading,
        PopularSearches = cfg.PopularSearches,
        FooterAboutLabel = cfg.FooterAboutLabel,
        LiveListingCount = liveCount
    };

    [HttpGet("locations")]
    public ActionResult<LocationsResponseDto> GetLocations()
    {
        return Ok(new LocationsResponseDto
        {
            AvailableLocations = CategoryCatalog.AvailableLocations,
            StateCityMap = CategoryCatalog.StateCityMap,
            BhubaneshwarAreas = CategoryCatalog.BhubaneshwarAreas,
            KanpurAreas = CategoryCatalog.KanpurAreas
        });
    }
}
