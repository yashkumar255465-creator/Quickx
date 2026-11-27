using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Quickx.Api.Models;

[Table("Locations")]
public class LocationEntity
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Required]
    [MaxLength(64)]
    public string StateName { get; set; } = string.Empty;

    [Required]
    [MaxLength(80)]
    public string CityName { get; set; } = string.Empty;

    [Required]
    [MaxLength(120)]
    public string DisplayLocation { get; set; } = string.Empty;

    [Required]
    [MaxLength(64)]
    public string AreaName { get; set; } = string.Empty;

    public int DefaultAdCount { get; set; }

    public bool IsPopular { get; set; } = true;
}
