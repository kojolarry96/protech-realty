-- ============================================================
-- ProTech Realty — Seed Data (Ghana Demo Properties)
-- ============================================================

-- Demo users
INSERT INTO users (id, email, full_name, phone, role, is_verified) VALUES
  ('00000000-0000-0000-0000-000000000001', 'kwame@example.com', 'Kwame Asante', '+233244123456', 'landlord', true),
  ('00000000-0000-0000-0000-000000000002', 'ama@example.com', 'Ama Boateng', '+233201987654', 'agent', true),
  ('00000000-0000-0000-0000-000000000003', 'kofi@example.com', 'Kofi Mensah', '+233277456789', 'buyer', false),
  ('00000000-0000-0000-0000-000000000004', 'admin@protechrealty.gh', 'Admin User', NULL, 'admin', true)
ON CONFLICT (id) DO NOTHING;

-- Demo properties
INSERT INTO properties (
  id, title, description, price, listing_type, property_type,
  status, bedrooms, bathrooms, area_sqft, location, region, address,
  latitude, longitude, owner_id, ai_price_score, fraud_score,
  verification_status, amenities
) VALUES
  (
    '10000000-0000-0000-0000-000000000001',
    'Luxury 4-Bedroom Villa in East Legon',
    'A stunning modern villa with premium finishes, 24/7 security, and breathtaking views in the heart of East Legon. Features an open-plan living area, chef''s kitchen, and private pool.',
    850000, 'sale', 'villa', 'active', 4, 4, 4200,
    'East Legon', 'Greater Accra', 'East Legon, Accra, Ghana',
    5.6326, -0.1498,
    '00000000-0000-0000-0000-000000000001', 87, 5, 'verified',
    ARRAY['Swimming Pool', 'Gym', '24/7 Security', 'Generator', 'CCTV', 'Garden', 'Parking', 'Air Conditioning']
  ),
  (
    '10000000-0000-0000-0000-000000000002',
    'Modern 3-Bed Apartment in Airport Residential',
    'Elegant apartment in one of Accra''s most prestigious neighbourhoods. Walking distance to Kotoka International Airport and major business districts.',
    3500, 'rent', 'apartment', 'active', 3, 2, 1800,
    'Airport Residential', 'Greater Accra', 'Airport Residential Area, Accra',
    5.5996, -0.1785,
    '00000000-0000-0000-0000-000000000002', 91, 3, 'verified',
    ARRAY['24/7 Security', 'Generator', 'Parking', 'Air Conditioning', 'Internet', 'Balcony']
  ),
  (
    '10000000-0000-0000-0000-000000000003',
    'Cozy 2-Bedroom Townhouse in Tema Community 25',
    'Well-maintained townhouse in a quiet gated community. Close to Tema Industrial Area and major highways.',
    1200, 'rent', 'townhouse', 'active', 2, 2, 1100,
    'Tema Community 25', 'Greater Accra', 'Community 25, Tema',
    5.6601, -0.0026,
    '00000000-0000-0000-0000-000000000001', 78, 8, 'verified',
    ARRAY['Gated Community', 'Parking', 'Borehole', 'Generator']
  ),
  (
    '10000000-0000-0000-0000-000000000004',
    'Executive 5-Bedroom House in Cantonments',
    'Grand executive residence in the diplomatic enclave of Cantonments, Accra. Features expansive compound, staff quarters and pristine landscaping.',
    1200000, 'sale', 'house', 'active', 5, 5, 6000,
    'Cantonments', 'Greater Accra', 'Cantonments, Accra, Ghana',
    5.5836, -0.1902,
    '00000000-0000-0000-0000-000000000002', 94, 2, 'verified',
    ARRAY['Swimming Pool', 'Garden', 'Staff Quarters', '24/7 Security', 'Generator', 'Air Conditioning', 'CCTV', 'Parking']
  ),
  (
    '10000000-0000-0000-0000-000000000005',
    '1-Bedroom Furnished Apartment in Osu',
    'Stylishly furnished studio apartment in the vibrant Osu neighbourhood. Perfect for professionals and young couples. Utilities included.',
    800, 'rent', 'apartment', 'active', 1, 1, 650,
    'Osu', 'Greater Accra', 'Oxford Street, Osu, Accra',
    5.5660, -0.1969,
    '00000000-0000-0000-0000-000000000001', 82, 4, 'verified',
    ARRAY['Furnished', 'Air Conditioning', 'Internet', 'Security', 'Water Included']
  ),
  (
    '10000000-0000-0000-0000-000000000006',
    'Modern Office Space in Labone',
    'Premium open-plan office space ideal for startups and growing businesses. Reception area, meeting rooms, and high-speed internet included.',
    5500, 'rent', 'commercial', 'active', 0, 2, 3000,
    'Labone', 'Greater Accra', 'Labone, Accra, Ghana',
    5.5740, -0.1850,
    '00000000-0000-0000-0000-000000000002', 76, 6, 'pending',
    ARRAY['High-Speed Internet', 'Meeting Rooms', 'Reception', 'Parking', 'Generator', 'Air Conditioning']
  ),
  (
    '10000000-0000-0000-0000-000000000007',
    'New 3-Bedroom House in Kumasi Nhyiaeso',
    'Brand new detached house in a serene neighbourhood in Kumasi. Close to KNUST and city centre. Ideal for families.',
    350000, 'sale', 'house', 'active', 3, 2, 1800,
    'Nhyiaeso', 'Ashanti', 'Nhyiaeso, Kumasi',
    6.6745, -1.5710,
    '00000000-0000-0000-0000-000000000001', 80, 5, 'verified',
    ARRAY['Borehole', 'Garden', 'Parking', 'Gated']
  ),
  (
    '10000000-0000-0000-0000-000000000008',
    'Affordable 2-Bedroom Apartment in Takoradi',
    'Clean and comfortable apartment in Takoradi''s growing real estate market. Close to Takoradi Port and Sekondi-Takoradi Metropolitan area.',
    950, 'rent', 'apartment', 'active', 2, 1, 900,
    'Takoradi', 'Western', 'Market Circle, Takoradi',
    4.8993, -1.7571,
    '00000000-0000-0000-0000-000000000002', 72, 10, 'unverified',
    ARRAY['Parking', 'Security']
  ),
  (
    '10000000-0000-0000-0000-000000000009',
    'Beach House in Kokrobite',
    'Charming beachfront property perfect for short stays and vacation rentals. Wake up to ocean views every day.',
    250, 'short-term', 'house', 'active', 3, 2, 1500,
    'Kokrobite', 'Greater Accra', 'Kokrobite Beach, Accra',
    5.5119, -0.3850,
    '00000000-0000-0000-0000-000000000001', 88, 3, 'verified',
    ARRAY['Beach Access', 'Air Conditioning', 'Fully Furnished', 'Wi-Fi', 'Kitchen', 'Outdoor Shower']
  ),
  (
    '10000000-0000-0000-0000-000000000010',
    'Prime Land 0.5 Acre in Adenta',
    'Serviced land plot in the fast-developing Adenta area, perfect for residential or commercial development. Indenture ready.',
    120000, 'sale', 'land', 'active', 0, 0, 21780,
    'Adenta', 'Greater Accra', 'Adenta, Accra, Ghana',
    5.7169, -0.1487,
    '00000000-0000-0000-0000-000000000002', 83, 2, 'verified',
    ARRAY['Indenture Available', 'Fenced', 'Accessible Road']
  ),
  (
    '10000000-0000-0000-0000-000000000011',
    'Penthouse Suite in Ridge',
    'Ultra-luxury penthouse with rooftop terrace and panoramic Accra skyline views. The ultimate in urban living.',
    4500, 'rent', 'apartment', 'active', 4, 3, 2800,
    'Ridge', 'Greater Accra', 'Ridge, Accra, Ghana',
    5.5800, -0.2050,
    '00000000-0000-0000-0000-000000000001', 96, 1, 'verified',
    ARRAY['Rooftop Terrace', 'Pool', 'Concierge', 'Gym', 'Generator', 'Smart Home', 'Private Lift', 'Parking']
  ),
  (
    '10000000-0000-0000-0000-000000000012',
    '4-Bedroom House in Kumasi Ahodwo',
    'Spacious family home in upscale Ahodwo. Features large living areas, private courtyard, and easy access to Kumasi Central Market.',
    580000, 'sale', 'house', 'active', 4, 3, 3200,
    'Ahodwo', 'Ashanti', 'Ahodwo, Kumasi, Ghana',
    6.6880, -1.6210,
    '00000000-0000-0000-0000-000000000002', 85, 4, 'verified',
    ARRAY['Garden', '24/7 Security', 'Generator', 'Parking', 'Borehole', 'Air Conditioning']
  )
ON CONFLICT (id) DO NOTHING;

-- Seed property images (using Unsplash)
INSERT INTO property_images (property_id, url, is_primary, "order") VALUES
  ('10000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1613490493576-7fde63329049?w=800', true, 0),
  ('10000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800', false, 1),
  ('10000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', false, 2),
  ('10000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800', true, 0),
  ('10000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800', false, 1),
  ('10000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800', true, 0),
  ('10000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800', true, 0),
  ('10000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800', false, 1),
  ('10000000-0000-0000-0000-000000000005', 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800', true, 0),
  ('10000000-0000-0000-0000-000000000006', 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800', true, 0),
  ('10000000-0000-0000-0000-000000000007', 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800', true, 0),
  ('10000000-0000-0000-0000-000000000008', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800', true, 0),
  ('10000000-0000-0000-0000-000000000009', 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800', true, 0),
  ('10000000-0000-0000-0000-000000000009', 'https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800', false, 1),
  ('10000000-0000-0000-0000-000000000010', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800', true, 0),
  ('10000000-0000-0000-0000-000000000011', 'https://images.unsplash.com/photo-1600607687644-a4d2e3eb5a0a?w=800', true, 0),
  ('10000000-0000-0000-0000-000000000011', 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800', false, 1),
  ('10000000-0000-0000-0000-000000000012', 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', true, 0)
ON CONFLICT DO NOTHING;
