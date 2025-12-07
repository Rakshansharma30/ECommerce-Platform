# Product Images Setup Guide

## 📁 Image Storage Location

All product images should be placed in:
```
frontend/public/images/products/
```

## 📂 Directory Structure

Create the following directory structure:

```
frontend/public/images/products/
├── electronics/
│   ├── samsung-s24-ultra.jpg
│   ├── iphone-15-pro-max.jpg
│   ├── sony-wh1000xm5.jpg
│   ├── macbook-pro-16.jpg
│   ├── samsung-55-qled.jpg
│   ├── ipad-pro-12.9.jpg
│   ├── dell-xps-15.jpg
│   ├── canon-eos-r6.jpg
│   ├── apple-watch-9.jpg
│   └── ps5.jpg
├── fashion/
│   ├── mens-tshirt.jpg
│   ├── silk-saree.jpg
│   ├── leather-jacket.jpg
│   ├── heels-sandals.jpg
│   ├── mens-suit.jpg
│   ├── designer-handbag.jpg
│   ├── sports-shoes.jpg
│   ├── designer-kurti.jpg
│   ├── mens-watch.jpg
│   └── pearl-necklace.jpg
├── home-kitchen/
│   ├── cookware-set.jpg
│   ├── mattress.jpg
│   ├── robot-vacuum.jpg
│   ├── air-fryer.jpg
│   ├── coffee-maker.jpg
│   ├── dining-set.jpg
│   ├── led-light.jpg
│   ├── water-purifier.jpg
│   ├── microwave.jpg
│   └── washing-machine.jpg
├── books/
│   ├── psychology-money.jpg
│   ├── atomic-habits.jpg
│   ├── 7-habits.jpg
│   ├── sapiens.jpg
│   ├── alchemist.jpg
│   ├── rich-dad.jpg
│   ├── subtle-art.jpg
│   ├── ikigai.jpg
│   ├── power-now.jpg
│   └── think-grow-rich.jpg
├── sports/
│   ├── yoga-mat.jpg
│   ├── dumbbells.jpg
│   ├── cricket-bat.jpg
│   ├── football.jpg
│   ├── badminton-racket.jpg
│   ├── treadmill.jpg
│   ├── cycling-helmet.jpg
│   ├── tennis-racket.jpg
│   ├── swimming-goggles.jpg
│   └── resistance-bands.jpg
├── beauty/
│   ├── vitamin-c-serum.jpg
│   ├── anti-aging-cream.jpg
│   ├── shampoo-set.jpg
│   ├── hair-trimmer.jpg
│   ├── cleansing-brush.jpg
│   ├── lipstick-set.jpg
│   ├── mens-perfume.jpg
│   ├── sunscreen.jpg
│   ├── hair-straightener.jpg
│   └── face-mask-set.jpg
├── toys/
│   ├── lego-classic.jpg
│   ├── drone.jpg
│   ├── monopoly.jpg
│   ├── rubiks-cube.jpg
│   ├── action-figures.jpg
│   ├── puzzle.jpg
│   ├── rc-car.jpg
│   ├── building-blocks.jpg
│   ├── chess-set.jpg
│   └── keyboard.jpg
├── automotive/
│   ├── phone-mount.jpg
│   ├── dash-cam.jpg
│   ├── car-vacuum.jpg
│   ├── seat-covers.jpg
│   ├── air-freshener.jpg
│   ├── tire-gauge.jpg
│   ├── jump-starter.jpg
│   ├── floor-mats.jpg
│   ├── car-charger.jpg
│   └── sunshade.jpg
├── health/
│   ├── bp-monitor.jpg
│   ├── weighing-scale.jpg
│   ├── protein-powder.jpg
│   ├── multivitamin.jpg
│   ├── massage-gun.jpg
│   ├── yoga-blocks.jpg
│   ├── resistance-loops.jpg
│   ├── foam-roller.jpg
│   ├── thermometer.jpg
│   └── first-aid-kit.jpg
└── groceries/
    ├── basmati-rice.jpg
    ├── olive-oil.jpg
    ├── honey.jpg
    ├── wheat-flour.jpg
    ├── green-tea.jpg
    ├── almonds.jpg
    ├── quinoa.jpg
    ├── dark-chocolate.jpg
    ├── turmeric.jpg
    └── coconut-oil.jpg
```

## 🖼️ Image Requirements

### Recommended Specifications:
- **Format:** JPG or PNG
- **Size:** 800x800px to 1200x1200px (square recommended)
- **File Size:** Under 500KB per image
- **Aspect Ratio:** 1:1 (square) for best display
- **Quality:** High quality, clear product images

### Image Naming Convention:
- Use lowercase letters
- Separate words with hyphens (-)
- Use descriptive names matching product names
- Example: `samsung-s24-ultra.jpg`

## 📝 Quick Setup Script

Create the directory structure:

```bash
# Windows PowerShell
cd frontend/public
New-Item -ItemType Directory -Path "images/products" -Force
New-Item -ItemType Directory -Path "images/products/electronics" -Force
New-Item -ItemType Directory -Path "images/products/fashion" -Force
New-Item -ItemType Directory -Path "images/products/home-kitchen" -Force
New-Item -ItemType Directory -Path "images/products/books" -Force
New-Item -ItemType Directory -Path "images/products/sports" -Force
New-Item -ItemType Directory -Path "images/products/beauty" -Force
New-Item -ItemType Directory -Path "images/products/toys" -Force
New-Item -ItemType Directory -Path "images/products/automotive" -Force
New-Item -ItemType Directory -Path "images/products/health" -Force
New-Item -ItemType Directory -Path "images/products/groceries" -Force
```

Or use this one-liner:
```bash
cd frontend/public
mkdir -p images/products/{electronics,fashion,home-kitchen,books,sports,beauty,toys,automotive,health,groceries}
```

## 🔄 After Adding Images

1. **Rebuild Frontend:**
   ```bash
   docker-compose build frontend
   docker-compose up -d frontend
   ```

2. **Or if running locally:**
   ```bash
   cd frontend
   npm run build
   ```

## 📋 Product List with Image Paths

All 100 products are seeded with their image paths. The paths are relative to `frontend/public/`, so:
- Database path: `/images/products/electronics/samsung-s24-ultra.jpg`
- Actual file: `frontend/public/images/products/electronics/samsung-s24-ultra.jpg`

## 🎨 Placeholder Images

If you don't have images yet, you can:
1. Use placeholder services like `https://via.placeholder.com/800`
2. Use stock images from Unsplash, Pexels, etc.
3. The frontend will show a placeholder if image is missing

## ✅ Verification

After adding images, verify they're accessible:
- Frontend: http://localhost:3000/products
- Check browser console for 404 errors
- Images should load in product cards

