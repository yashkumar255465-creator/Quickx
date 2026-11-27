# Quickx India Classifieds — ASP.NET Core 8 Web API

Complete C# .NET 8 Web API backend tailored to the Quickx React UI (`cars`, `motorcycles`, `phones`, `furniture`, `bicycles`, `appliances`, `electronics`, `hobbies`, `fashion`, `jobs`, `pets`, `ev-autos`, `rent-vehicle`, and `rooms`).

## Features
- **Listings & Filtering (`GET /api/listings`)**: Supports all category-specific filters (budget range, brands, model year, fuel, transmission, storage, engine CC, salary period, job type, pet breed/age/health, EV vehicle/battery type, rental duration, permits, full-text search, and sorting).
- **Home Page Sections (`GET /api/listings/home`)**: Returns grouped sections (`electronics`, `vehicles`, `furniture`, `rooms`) and fresh recommendations.
- **Post, Update & Delete Ads (`POST /api/listings`, `PUT /api/listings/{id}`, `DELETE /api/listings/{id}`, `POST /api/listings/suggest-copy`)**: Full CRUD and ad-copy suggestion matching the 2-step `PostAdPage` workflow across all 13 categories including `Rent-Vehicle` (`Rent-BUSES`, `Rent-CARS`, `Rent-AUTOS`), `EV Autos`, `Jobs`, `Pets`, `Cars`, `Fashion`, and `Hobbies`.
- **Category & Location Metadata (`GET /api/categories`, `GET /api/categories/{id}`, `GET /api/categories/locations`)**: Serves breadcrumbs, subcategories, budget histograms, brands, filter groups, and city neighborhoods.
- **Wishlist (`GET / POST / DELETE /api/wishlist`)**: Persistent saved ads per user (`X-User-Id` header, defaults to `bikram-k`).
- **Buyer-Seller Chat & Quick Offers (`GET / POST /api/chats`)**: Persistent chat threads, offer submissions, and replies.
- **Photo Uploads (`POST /api/uploads/photos`)**: Multi-file upload (up to 20 images) served from `/uploads/...`.
- **SQLite + EF Core**: Automatically creates and seeds `quickx.db` on first run.

## Running Locally

1. Install [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0).
2. Start the API:
   ```bash
   cd backend/Quickx.Api
   dotnet restore
   dotnet run
   ```
   Swagger UI opens at `http://localhost:5150/swagger`.
3. Connect the React frontend by setting `VITE_API_BASE_URL="http://localhost:5150"` in `.env` and running `npm run dev` on port `3000`.
