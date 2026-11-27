using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Quickx.Api.Data;
using Quickx.Api.Models;

namespace Quickx.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LocationsController : ControllerBase
{
    private readonly QuickxDbContext _db;

    public LocationsController(QuickxDbContext db)
    {
        _db = db;
    }

    /// <summary>
    /// Search locations with real-time suggestions by keyword (matches Area, City, State, or DisplayLocation)
    /// </summary>
    [HttpGet("suggest")]
    public async Task<ActionResult<IEnumerable<LocationSuggestionDto>>> Suggest([FromQuery] string? q)
    {
        var query = (q ?? string.Empty).Trim().ToLowerInvariant();

        var locationsQuery = _db.Locations.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(query))
        {
            locationsQuery = locationsQuery.Where(l =>
                l.AreaName.ToLower().Contains(query) ||
                l.CityName.ToLower().Contains(query) ||
                l.StateName.ToLower().Contains(query) ||
                l.DisplayLocation.ToLower().Contains(query));
        }

        var results = await locationsQuery
            .OrderByDescending(l => l.IsPopular)
            .ThenByDescending(l => l.DefaultAdCount)
            .Take(20)
            .Select(l => new LocationSuggestionDto
            {
                Id = l.Id,
                Area = l.AreaName,
                City = l.CityName,
                State = l.StateName,
                DisplayLocation = l.DisplayLocation,
                FullLabel = $"{l.AreaName}, {l.DisplayLocation}",
                AdCount = l.DefaultAdCount,
                IsPopular = l.IsPopular
            })
            .ToListAsync();

        return Ok(results);
    }

    /// <summary>
    /// Get all distinct available city display locations with their sub-areas
    /// </summary>
    [HttpGet("cities")]
    public async Task<ActionResult<IEnumerable<CityGroupDto>>> GetCityGroups()
    {
        var rawLocations = await _db.Locations
            .AsNoTracking()
            .OrderBy(l => l.DisplayLocation)
            .ThenBy(l => l.AreaName)
            .ToListAsync();

        var grouped = rawLocations
            .GroupBy(l => l.DisplayLocation)
            .Select(g => new CityGroupDto
            {
                DisplayLocation = g.Key,
                StateName = g.First().StateName,
                CityName = g.First().CityName,
                TotalAds = g.Sum(x => x.DefaultAdCount),
                Areas = g.Select(x => new AreaCountDto
                {
                    Name = x.AreaName,
                    Count = x.DefaultAdCount
                }).ToList()
            })
            .OrderByDescending(c => c.TotalAds)
            .ToList();

        return Ok(grouped);
    }
}

public class LocationSuggestionDto
{
    public int Id { get; set; }
    public string Area { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string State { get; set; } = string.Empty;
    public string DisplayLocation { get; set; } = string.Empty;
    public string FullLabel { get; set; } = string.Empty;
    public int AdCount { get; set; }
    public bool IsPopular { get; set; }
}

public class CityGroupDto
{
    public string DisplayLocation { get; set; } = string.Empty;
    public string StateName { get; set; } = string.Empty;
    public string CityName { get; set; } = string.Empty;
    public int TotalAds { get; set; }
    public List<AreaCountDto> Areas { get; set; } = new();
}

public class AreaCountDto
{
    public string Name { get; set; } = string.Empty;
    public int Count { get; set; }
}
