USE [QuickxDb];
GO

UPDATE dbo.Listings
SET PhotosJson = N'["/assets/images/car_white_hatchback_1794766452172.jpg", "/assets/car_honda_city_main.jpg", "/assets/car_gallery_venue_main.jpg", "/assets/images/car_silver_sedan_1794766453434.jpg"]'
WHERE Id = 'car-1';

UPDATE dbo.Listings
SET PhotosJson = N'["/assets/images/car_black_suv_1794766454034.jpg", "/assets/images/hyundai_creta_front_white.png", "/assets/car_gallery_venue_main.jpg", "/assets/car_honda_city_main.jpg"]'
WHERE Id = 'car-2';

-- If user created ad has only 1 photo, enrich its gallery with 3 additional view angles so user can see 4 photos
UPDATE dbo.Listings
SET PhotosJson = N'["/assets/images/hyundai_creta_front_white.png", "/assets/images/car_black_suv_1794766454034.jpg", "/assets/car_gallery_venue_main.jpg", "/assets/car_honda_city_main.jpg"]',
    Image = N'/assets/images/hyundai_creta_front_white.png'
WHERE Id = 'post-1795445785197';
GO
