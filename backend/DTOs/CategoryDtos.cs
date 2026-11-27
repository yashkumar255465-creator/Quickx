namespace Quickx.Api.DTOs;

public class BreadcrumbItemDto
{
    public string Label { get; set; } = string.Empty;
    public string? PageId { get; set; }
}

public class SubCategoryNodeDto
{
    public string Label { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
    public int? Count { get; set; }
    public string? Description { get; set; }
}

public class FilterGroupOptionDto
{
    public string Label { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
    public int? Count { get; set; }
}

public class CategoryFilterGroupDto
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Type { get; set; } = "checkbox";
    public List<FilterGroupOptionDto> Options { get; set; } = new();
}

public class CategoryConfigDto
{
    public string Id { get; set; } = string.Empty;
    public string NavLabel { get; set; } = string.Empty;
    public List<BreadcrumbItemDto> Breadcrumb { get; set; } = new();
    public string H1Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string AdsCountLabel { get; set; } = string.Empty;
    public string SearchPlaceholder { get; set; } = string.Empty;
    public string? ParentCategoryLabel { get; set; }
    public string SubCategoryHeading { get; set; } = string.Empty;
    public List<SubCategoryNodeDto> SubCategories { get; set; } = new();
    public string? BudgetSectionTitle { get; set; }
    public decimal BudgetMinDefault { get; set; }
    public decimal BudgetMaxDefault { get; set; }
    public List<int> BudgetHistogram { get; set; } = new();
    public string? BrandSectionTitle { get; set; }
    public List<FilterGroupOptionDto> Brands { get; set; } = new();
    public List<CategoryFilterGroupDto> ExtraFilterGroups { get; set; } = new();
    public string PromoTitle { get; set; } = string.Empty;
    public string PromoSubtitle { get; set; } = string.Empty;
    public string PromoCta { get; set; } = string.Empty;
    public string PopularSearchesHeading { get; set; } = string.Empty;
    public List<string> PopularSearches { get; set; } = new();
    public string FooterAboutLabel { get; set; } = string.Empty;
    public int LiveListingCount { get; set; }
}

public class AreaItemDto
{
    public string Label { get; set; } = string.Empty;
    public int Count { get; set; }
}

public class LocationsResponseDto
{
    public List<string> AvailableLocations { get; set; } = new();
    public Dictionary<string, Dictionary<string, List<string>>> StateCityMap { get; set; } = new();
    public List<AreaItemDto> BhubaneshwarAreas { get; set; } = new();
    public List<AreaItemDto> KanpurAreas { get; set; } = new();
}
