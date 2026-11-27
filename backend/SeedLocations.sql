USE [QuickxDb];
GO

-- Insert comprehensive Indian cities and areas into Locations table
MERGE INTO dbo.Locations AS target
USING (VALUES
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Patia', 412, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Saheed Nagar', 218, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Nayapalli', 174, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Jaydev Vihar', 132, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Cuttack Road', 98, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Khandagiri', 84, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Chandrasekharpur', 110, 1),
    (N'Odisha', N'Bhubaneshwar', N'Bhubaneshwar, Odisha', N'Old Town', 65, 0),
    (N'Odisha', N'Cuttack', N'Cuttack, Odisha', N'Badambadi', 45, 0),
    (N'Odisha', N'Cuttack', N'Cuttack, Odisha', N'Link Road', 38, 0),
    (N'Odisha', N'Cuttack', N'Cuttack, Odisha', N'CDA Sector 9', 54, 0),

    (N'Uttar Pradesh', N'Kanpur', N'Kanpur, Uttar Pradesh', N'Kidwai Nagar', 64, 1),
    (N'Uttar Pradesh', N'Kanpur', N'Kanpur, Uttar Pradesh', N'Civil Lines', 52, 1),
    (N'Uttar Pradesh', N'Kanpur', N'Kanpur, Uttar Pradesh', N'Shukla Ganj', 38, 1),
    (N'Uttar Pradesh', N'Kanpur', N'Kanpur, Uttar Pradesh', N'Lal Bangla', 29, 1),
    (N'Uttar Pradesh', N'Kanpur', N'Kanpur, Uttar Pradesh', N'Shyam Nagar', 22, 1),
    (N'Uttar Pradesh', N'Kanpur', N'Kanpur, Uttar Pradesh', N'Jajmau', 14, 1),
    (N'Uttar Pradesh', N'Kanpur', N'Kanpur, Uttar Pradesh', N'Kakadeo', 85, 1),
    (N'Uttar Pradesh', N'Kanpur', N'Kanpur, Uttar Pradesh', N'Swaroop Nagar', 73, 1),
    (N'Uttar Pradesh', N'Kanpur', N'Kanpur, Uttar Pradesh', N'Govind Nagar', 68, 1),
    (N'Uttar Pradesh', N'Kanpur', N'Kanpur, Uttar Pradesh', N'Kanpur Cantonment', 42, 1),

    (N'Uttar Pradesh', N'Lucknow', N'Lucknow, Uttar Pradesh', N'Gomti Nagar', 195, 1),
    (N'Uttar Pradesh', N'Lucknow', N'Lucknow, Uttar Pradesh', N'Hazratganj', 140, 1),
    (N'Uttar Pradesh', N'Lucknow', N'Lucknow, Uttar Pradesh', N'Aliganj', 112, 1),
    (N'Uttar Pradesh', N'Lucknow', N'Lucknow, Uttar Pradesh', N'Indira Nagar', 105, 1),
    (N'Uttar Pradesh', N'Lucknow', N'Lucknow, Uttar Pradesh', N'Lucknow Cantonment', 64, 1),
    (N'Uttar Pradesh', N'Lucknow', N'Lucknow, Uttar Pradesh', N'Lucknow Zoo', 45, 0),
    (N'Uttar Pradesh', N'Lucknow', N'Lucknow, Uttar Pradesh', N'Lucknow University', 35, 0),
    (N'Uttar Pradesh', N'Lucknow', N'Lucknow, Uttar Pradesh', N'Ashiyana', 78, 1),

    (N'Delhi NCR', N'New Delhi', N'Delhi NCR', N'Connaught Place', 210, 1),
    (N'Delhi NCR', N'New Delhi', N'Delhi NCR', N'South Extension', 185, 1),
    (N'Delhi NCR', N'Noida', N'Delhi NCR', N'Sector 18', 190, 1),
    (N'Delhi NCR', N'Noida', N'Delhi NCR', N'Sector 62', 140, 1),
    (N'Delhi NCR', N'Gurugram', N'Delhi NCR', N'Cyber Hub', 240, 1),
    (N'Delhi NCR', N'Gurugram', N'Delhi NCR', N'DLF Phase 5', 180, 1),

    (N'Maharashtra', N'Mumbai', N'Mumbai, Maharashtra', N'Andheri West', 310, 1),
    (N'Maharashtra', N'Mumbai', N'Mumbai, Maharashtra', N'Bandra West', 280, 1),
    (N'Maharashtra', N'Mumbai', N'Mumbai, Maharashtra', N'Powai', 195, 1),
    (N'Maharashtra', N'Mumbai', N'Mumbai, Maharashtra', N'Borivali West', 165, 1),
    (N'Maharashtra', N'Pune', N'Pune, Maharashtra', N'Hinjewadi', 220, 1),
    (N'Maharashtra', N'Pune', N'Pune, Maharashtra', N'Kothrud', 175, 1),
    (N'Maharashtra', N'Pune', N'Pune, Maharashtra', N'Viman Nagar', 190, 1),
    (N'Maharashtra', N'Pune', N'Pune, Maharashtra', N'Wakad', 160, 1),

    (N'Karnataka', N'Bengaluru', N'Bengaluru, Karnataka', N'Koramangala', 350, 1),
    (N'Karnataka', N'Bengaluru', N'Bengaluru, Karnataka', N'Indiranagar', 320, 1),
    (N'Karnataka', N'Bengaluru', N'Bengaluru, Karnataka', N'HSR Layout', 290, 1),
    (N'Karnataka', N'Bengaluru', N'Bengaluru, Karnataka', N'Whitefield', 260, 1),
    (N'Karnataka', N'Bengaluru', N'Bengaluru, Karnataka', N'Electronic City', 195, 1),

    (N'Telangana', N'Hyderabad', N'Hyderabad, Telangana', N'Hitec City', 280, 1),
    (N'Telangana', N'Hyderabad', N'Hyderabad, Telangana', N'Gachibowli', 240, 1),
    (N'Telangana', N'Hyderabad', N'Hyderabad, Telangana', N'Madhapur', 210, 1),
    (N'Telangana', N'Hyderabad', N'Hyderabad, Telangana', N'Banjara Hills', 195, 1),
    (N'Telangana', N'Hyderabad', N'Hyderabad, Telangana', N'Jubilee Hills', 180, 1),

    (N'West Bengal', N'Kolkata', N'Kolkata, West Bengal', N'Salt Lake', 210, 1),
    (N'West Bengal', N'Kolkata', N'Kolkata, West Bengal', N'New Town', 195, 1),
    (N'West Bengal', N'Kolkata', N'Kolkata, West Bengal', N'Park Street', 145, 1),
    (N'West Bengal', N'Kolkata', N'Kolkata, West Bengal', N'Ballygunge', 120, 1),

    (N'Tamil Nadu', N'Chennai', N'Chennai, Tamil Nadu', N'T. Nagar', 220, 1),
    (N'Tamil Nadu', N'Chennai', N'Chennai, Tamil Nadu', N'Adyar', 180, 1),
    (N'Tamil Nadu', N'Chennai', N'Chennai, Tamil Nadu', N'Anna Nagar', 195, 1),
    (N'Tamil Nadu', N'Chennai', N'Chennai, Tamil Nadu', N'Velachery', 165, 1)
) AS source (StateName, CityName, DisplayLocation, AreaName, DefaultAdCount, IsPopular)
ON (target.DisplayLocation = source.DisplayLocation AND target.AreaName = source.AreaName)
WHEN MATCHED THEN
    UPDATE SET 
        target.StateName = source.StateName,
        target.CityName = source.CityName,
        target.DefaultAdCount = source.DefaultAdCount,
        target.IsPopular = source.IsPopular
WHEN NOT MATCHED THEN
    INSERT (StateName, CityName, DisplayLocation, AreaName, DefaultAdCount, IsPopular)
    VALUES (source.StateName, source.CityName, source.DisplayLocation, source.AreaName, source.DefaultAdCount, source.IsPopular);
GO
