using Microsoft.EntityFrameworkCore;
using Quickx.Api.Models;

namespace Quickx.Api.Data;

public class QuickxDbContext : DbContext
{
    public QuickxDbContext(DbContextOptions<QuickxDbContext> options) : base(options)
    {
    }

    public DbSet<Listing> Listings => Set<Listing>();
    public DbSet<WishlistItem> WishlistItems => Set<WishlistItem>();
    public DbSet<ChatThread> ChatThreads => Set<ChatThread>();
    public DbSet<ChatMessage> ChatMessages => Set<ChatMessage>();
    public DbSet<UserProfile> UserProfiles => Set<UserProfile>();
    public DbSet<LocationEntity> Locations => Set<LocationEntity>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Listing>(entity =>
        {
            entity.HasIndex(l => l.CategoryPage);
            entity.HasIndex(l => l.SubCategory);
            entity.HasIndex(l => l.Area);
            entity.HasIndex(l => l.City);
            entity.HasIndex(l => l.Price);
            entity.HasIndex(l => l.Timestamp);
            entity.HasIndex(l => l.HomeSection);
        });

        modelBuilder.Entity<WishlistItem>(entity =>
        {
            entity.HasIndex(w => new { w.UserId, w.ListingId }).IsUnique();
            entity.HasOne(w => w.Listing)
                  .WithMany()
                  .HasForeignKey(w => w.ListingId)
                  .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<ChatThread>(entity =>
        {
            entity.HasIndex(c => new { c.UserId, c.ListingId }).IsUnique();
            entity.Property(c => c.ListingPrice)
                  .HasPrecision(18, 2);
            entity.HasMany(c => c.Messages)
                  .WithOne(m => m.ChatThread)
                  .HasForeignKey(m => m.ChatThreadId)
                  .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<ChatMessage>(entity =>
        {
            entity.Property(m => m.OfferAmount)
                  .HasPrecision(18, 2);
        });

        modelBuilder.Entity<UserProfile>(entity =>
        {
            entity.HasKey(u => u.Id);
        });
    }
}
