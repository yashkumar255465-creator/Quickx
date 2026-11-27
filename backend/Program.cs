using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Quickx.Api.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers()
    .AddJsonOptions(opts =>
    {
        opts.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
    });

builder.Services.AddMemoryCache();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new()
    {
        Title = "Quickx India Classifieds Web API",
        Version = "v1",
        Description = "ASP.NET Core 8 REST API for Quickx marketplace listings, categories, filters, Post Ad, wishlist, and buyer-seller chats."
    });
});

var provider = builder.Configuration["DatabaseProvider"] ?? "SqlServer";
var sqlServerConn = builder.Configuration.GetConnectionString("SqlServerConnection");
var sqliteConn = builder.Configuration.GetConnectionString("SqliteConnection") ?? "Data Source=quickx.db";

builder.Services.AddDbContext<QuickxDbContext>(options =>
{
    if (provider.Equals("SqlServer", StringComparison.OrdinalIgnoreCase) && !string.IsNullOrWhiteSpace(sqlServerConn))
    {
        options.UseSqlServer(sqlServerConn, sqlOpts =>
        {
            sqlOpts.EnableRetryOnFailure(3);
        });
    }
    else
    {
        options.UseSqlite(sqliteConn);
    }
});

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>()
    ?? new[] { "http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173" };

builder.Services.AddCors(options =>
{
    options.AddPolicy("QuickxCors", policy =>
    {
        policy.WithOrigins(allowedOrigins)
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Ensure database & seed data on startup (with graceful fallback if local SQL Server service is stopped)
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<QuickxDbContext>();
    try
    {
        await db.Database.EnsureCreatedAsync();
        await DbSeeder.SeedAsync(db);
        app.Logger.LogInformation("Successfully initialized Quickx database using provider: {Provider}", db.Database.ProviderName);
    }
    catch (Exception ex)
    {
        app.Logger.LogWarning(ex, "Could not automatically initialize SQL Server database. Please ensure SQL Server is started or execute QuickxDb_Setup.sql in SSMS.");
    }
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("QuickxCors");

var webRoot = Path.Combine(app.Environment.ContentRootPath, "wwwroot");
Directory.CreateDirectory(Path.Combine(webRoot, "uploads"));
app.UseStaticFiles();

app.MapControllers();

app.MapGet("/api/health", (QuickxDbContext db) => Results.Ok(new
{
    status = "healthy",
    service = "Quickx.Api",
    databaseProvider = db.Database.ProviderName,
    timestampUtc = DateTime.UtcNow
}));

app.Run();
