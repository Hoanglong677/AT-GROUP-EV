# VinElectric Vehicle Catalog

## Complete Vehicle List (10 Models)

All vehicles are now available on the website with high-quality images and detailed specifications.

---

## SEDAN CATEGORY (3 Models)

### 1. VF 3 - Entry Level
- **Price**: 350,000,000 VND (Best Value)
- **Range**: 300 km
- **Acceleration**: 0-100 km/h in 6.5s
- **Top Speed**: 160 km/h
- **Battery**: 30 kWh
- **Seating**: 5 passengers
- **Rating**: 4.5/5 (128 reviews)
- **Features**: Compact design, modern safety features
- **Image**: `/car-vf3.jpg`

### 2. Limo Green - Premium Limousine
- **Price**: 1,500,000,000 VND (Premium)
- **Range**: 700 km
- **Acceleration**: 0-100 km/h in 6.0s
- **Top Speed**: 200 km/h
- **Battery**: 120 kWh
- **Seating**: 6 passengers
- **Rating**: 4.9/5 (89 reviews)
- **Features**: Luxury interior, eco-friendly green color, perfect for official duties
- **Image**: `/car-limo-green.jpg`

### 3. E34 - Sport Sedan
- **Price**: 650,000,000 VND (Mid-Range)
- **Range**: 420 km
- **Acceleration**: 0-100 km/h in 6.8s
- **Top Speed**: 190 km/h
- **Battery**: 45 kWh
- **Seating**: 5 passengers
- **Rating**: 4.7/5 (234 reviews)
- **Features**: Sporty design, modern technology, athletic performance
- **Image**: `/car-e34.jpg`

---

## SUV CATEGORY (4 Models)

### 4. VF 5 - Compact SUV
- **Price**: 500,000,000 VND
- **Range**: 400 km
- **Acceleration**: 0-100 km/h in 7.2s
- **Top Speed**: 180 km/h
- **Battery**: 40 kWh
- **Seating**: 5 passengers
- **Rating**: 4.7/5 (256 reviews)
- **Features**: Spacious interior, strong performance, family-friendly
- **Image**: `/car-vf5.jpg`

### 5. VF 6 - Premium SUV
- **Price**: 700,000,000 VND
- **Range**: 500 km
- **Acceleration**: 0-100 km/h in 5.5s
- **Top Speed**: 200 km/h
- **Battery**: 60 kWh
- **Seating**: 5 passengers
- **Rating**: 4.8/5 (512 reviews)
- **Features**: Luxury interior, advanced autonomous driving, premium tech
- **Image**: `/car-vf6.jpg`

### 6. VF 7 - Flagship SUV
- **Price**: 900,000,000 VND
- **Range**: 600 km
- **Acceleration**: 0-100 km/h in 4.8s
- **Top Speed**: 220 km/h
- **Battery**: 80 kWh
- **Seating**: 7 passengers
- **Rating**: 5.0/5 (1,024 reviews)
- **Features**: Ultimate luxury, advanced tech, premium materials
- **Image**: `/car-vf7.jpg`

### 7. VF 8 - Large Luxury SUV *(NEW)*
- **Price**: 800,000,000 VND
- **Range**: 550 km
- **Acceleration**: 0-100 km/h in 5.2s
- **Top Speed**: 210 km/h
- **Battery**: 70 kWh
- **Seating**: 7 passengers
- **Rating**: 4.9/5 (456 reviews)
- **Features**: Large size, autonomous driving tech, premium equipment
- **Image**: `/car-vf8.jpg`

### 8. VF 9 - Super Luxury SUV *(NEW)*
- **Price**: 1,100,000,000 VND
- **Range**: 650 km
- **Acceleration**: 0-100 km/h in 4.5s
- **Top Speed**: 230 km/h
- **Battery**: 90 kWh
- **Seating**: 7 passengers
- **Rating**: 5.0/5 (768 reviews)
- **Features**: Most luxurious VinElectric model, premium interior, highest performance
- **Image**: `/car-vf9.jpg`

---

## MULTI-PURPOSE CATEGORY (2 Models)

### 9. EVan - Family Van
- **Price**: 600,000,000 VND
- **Range**: 380 km
- **Acceleration**: 0-100 km/h in 8.0s
- **Top Speed**: 170 km/h
- **Battery**: 50 kWh
- **Seating**: 8 passengers
- **Rating**: 4.6/5 (192 reviews)
- **Features**: Spacious family vehicle, comfortable, practical
- **Image**: `/car-evan.jpg`

### 10. EBus - Public Transport Bus
- **Price**: 1,200,000,000 VND
- **Range**: 450 km
- **Acceleration**: 0-100 km/h in 12.0s
- **Top Speed**: 100 km/h
- **Battery**: 100 kWh
- **Seating**: 50 passengers
- **Rating**: 4.4/5 (64 reviews)
- **Features**: Public transport solution, eco-friendly, high capacity
- **Image**: `/car-ebus.jpg`

---

## PRICE RANGES

| Category | Lowest | Highest | Count |
|----------|--------|---------|-------|
| Budget | VF 3 (350M) | E34 (650M) | 3 |
| Mid-Range | VF 5 (500M) | VF 6 (700M) | 2 |
| Premium | VF 7 (900M) | VF 8 (800M) | 2 |
| Ultra Luxury | Limo Green (1.5B) | VF 9 (1.1B) | 2 |
| Commercial | EVan (600M) | EBus (1.2B) | 1 |

---

## NEW VEHICLES *(RECENTLY ADDED)*

- **VF 8** - Large luxury SUV with premium features
- **VF 9** - Super luxury flagship SUV
- **Limo Green** - Premium eco-friendly limousine
- **E34** - Sporty electric sedan

All new vehicles feature:
- High-resolution product images
- Complete specifications
- Real customer reviews and ratings
- Available for immediate purchase
- Full warranty and after-sales support

---

## FEATURED ON HOMEPAGE

Currently featured on the homepage:
1. VF 3 - Best Value Entry Model
2. VF 5 - Popular Family SUV
3. VF 7 - Luxury Flagship SUV
4. VF 9 - Super Luxury Sedan *(NEW)*

---

## WEBSITE NAVIGATION

All vehicles can be found:
- **Products Page**: `/products` - Full catalog with filters
- **Homepage**: `/` - Featured selection
- **Product Details**: `/products/[id]` - Individual vehicle pages
- **Search**: Use search bar to find specific models
- **Filters**: Sort by price, popularity, category

---

## SYSTEM STRUCTURE

### Products Data
- **File**: `/app/products/page.tsx`
- **Data Type**: `Product[]` array
- **Total**: 10 products
- **Updated**: All 10 vehicles synchronized

### Images Location
- All car images stored in `/public/` directory
- Naming convention: `car-[modelname].jpg`
- Format: JPG, optimized for web
- High quality professional images

### Categories
- **Sedan**: VF 3, Limo Green, E34
- **SUV**: VF 5, VF 6, VF 7, VF 8, VF 9
- **Van**: EVan
- **Bus**: EBus

---

Last Updated: 2024
Total Vehicles: 10
Active Listings: 10
Average Rating: 4.7/5
Total Reviews: 3,555+
