import os
import requests
from pathlib import Path
import time
from urllib.parse import quote

# Product mappings with specific search queries for Pexels
PRODUCTS = {
    'electronics': [
        ('samsung-s24-ultra.jpg', 'samsung galaxy smartphone black'),
        ('iphone-15-pro-max.jpg', 'iphone pro max smartphone'),
        ('sony-wh1000xm5.jpg', 'sony headphones wireless black'),
        ('macbook-pro-16.jpg', 'macbook pro laptop silver'),
        ('samsung-55-qled.jpg', 'samsung tv television display'),
        ('ipad-pro-12.9.jpg', 'ipad tablet apple device'),
        ('dell-xps-15.jpg', 'dell laptop computer silver'),
        ('canon-eos-r6.jpg', 'canon camera professional dslr'),
        ('apple-watch-9.jpg', 'apple watch smartwatch'),
        ('ps5.jpg', 'playstation console gaming white'),
    ],
    'fashion': [
        ('mens-tshirt.jpg', 'mens tshirt casual clothing'),
        ('silk-saree.jpg', 'indian saree silk traditional'),
        ('leather-jacket.jpg', 'leather jacket black fashion'),
        ('heels-sandals.jpg', 'high heels womens shoes'),
        ('mens-suit.jpg', 'mens suit formal business'),
        ('designer-handbag.jpg', 'luxury handbag purse leather'),
        ('sports-shoes.jpg', 'running shoes sneakers sports'),
        ('designer-kurti.jpg', 'indian kurti ethnic wear'),
        ('mens-watch.jpg', 'luxury watch chronograph mens'),
        ('pearl-necklace.jpg', 'pearl necklace jewelry elegant'),
    ],
    'home-kitchen': [
        ('cookware-set.jpg', 'cookware pots pans stainless'),
        ('mattress.jpg', 'mattress bed memory foam'),
        ('robot-vacuum.jpg', 'robot vacuum cleaner home'),
        ('air-fryer.jpg', 'air fryer kitchen appliance'),
        ('coffee-maker.jpg', 'coffee machine maker espresso'),
        ('dining-set.jpg', 'dining table chairs furniture'),
        ('led-light.jpg', 'led bulb smart light'),
        ('water-purifier.jpg', 'water filter purifier kitchen'),
        ('microwave.jpg', 'microwave oven kitchen appliance'),
        ('washing-machine.jpg', 'washing machine laundry appliance'),
    ],
    'books': [
        ('psychology-money.jpg', 'book cover money finance'),
        ('atomic-habits.jpg', 'book cover habits self help'),
        ('7-habits.jpg', 'book cover success motivation'),
        ('sapiens.jpg', 'book cover history sapiens'),
        ('alchemist.jpg', 'book cover alchemist novel'),
        ('rich-dad.jpg', 'book cover finance investing'),
        ('subtle-art.jpg', 'book cover self improvement'),
        ('ikigai.jpg', 'book cover japanese wellness'),
        ('power-now.jpg', 'book cover mindfulness spiritual'),
        ('think-grow-rich.jpg', 'book cover success wealth'),
    ],
    'sports': [
        ('yoga-mat.jpg', 'yoga mat exercise fitness'),
        ('dumbbells.jpg', 'dumbbells weights fitness gym'),
        ('cricket-bat.jpg', 'cricket bat sports equipment'),
        ('football.jpg', 'soccer ball football sports'),
        ('badminton-racket.jpg', 'badminton racket sports'),
        ('treadmill.jpg', 'treadmill exercise machine gym'),
        ('cycling-helmet.jpg', 'bicycle helmet cycling safety'),
        ('tennis-racket.jpg', 'tennis racket sports equipment'),
        ('swimming-goggles.jpg', 'swimming goggles pool'),
        ('resistance-bands.jpg', 'resistance bands exercise fitness'),
    ],
    'beauty': [
        ('vitamin-c-serum.jpg', 'vitamin serum skincare bottle'),
        ('anti-aging-cream.jpg', 'face cream skincare jar'),
        ('shampoo-set.jpg', 'shampoo bottles hair care'),
        ('hair-trimmer.jpg', 'hair trimmer clipper grooming'),
        ('cleansing-brush.jpg', 'facial brush cleansing skincare'),
        ('lipstick-set.jpg', 'lipstick makeup cosmetics'),
        ('mens-perfume.jpg', 'perfume bottle mens fragrance'),
        ('sunscreen.jpg', 'sunscreen lotion skincare bottle'),
        ('hair-straightener.jpg', 'hair straightener flat iron'),
        ('face-mask-set.jpg', 'face masks skincare beauty'),
    ],
    'toys': [
        ('lego-classic.jpg', 'lego blocks building toys'),
        ('drone.jpg', 'drone quadcopter camera flying'),
        ('monopoly.jpg', 'monopoly board game box'),
        ('rubiks-cube.jpg', 'rubiks cube puzzle colorful'),
        ('action-figures.jpg', 'action figures toys collectible'),
        ('puzzle.jpg', 'jigsaw puzzle pieces colorful'),
        ('rc-car.jpg', 'remote control car toy'),
        ('building-blocks.jpg', 'building blocks toy colorful'),
        ('chess-set.jpg', 'chess board pieces wooden'),
        ('keyboard.jpg', 'toy keyboard piano musical'),
    ],
    'automotive': [
        ('phone-mount.jpg', 'car phone holder mount'),
        ('dash-cam.jpg', 'dashboard camera car recorder'),
        ('car-vacuum.jpg', 'handheld vacuum car cleaner'),
        ('seat-covers.jpg', 'car seat covers interior'),
        ('air-freshener.jpg', 'car air freshener fragrance'),
        ('tire-gauge.jpg', 'tire pressure gauge tool'),
        ('jump-starter.jpg', 'car battery jump starter'),
        ('floor-mats.jpg', 'car floor mats rubber'),
        ('car-charger.jpg', 'usb car charger adapter'),
        ('sunshade.jpg', 'car sunshade windshield cover'),
    ],
    'health': [
        ('bp-monitor.jpg', 'blood pressure monitor medical'),
        ('weighing-scale.jpg', 'digital scale bathroom weight'),
        ('protein-powder.jpg', 'protein powder supplement container'),
        ('multivitamin.jpg', 'vitamin pills bottle supplements'),
        ('massage-gun.jpg', 'massage gun percussion therapy'),
        ('yoga-blocks.jpg', 'yoga blocks foam equipment'),
        ('resistance-loops.jpg', 'resistance bands loops exercise'),
        ('foam-roller.jpg', 'foam roller exercise recovery'),
        ('thermometer.jpg', 'digital thermometer medical'),
        ('first-aid-kit.jpg', 'first aid kit medical box'),
    ],
    'groceries': [
        ('basmati-rice.jpg', 'basmati rice bag grain'),
        ('olive-oil.jpg', 'olive oil bottle extra virgin'),
        ('honey.jpg', 'honey jar natural organic'),
        ('wheat-flour.jpg', 'flour bag wheat baking'),
        ('green-tea.jpg', 'green tea box bags'),
        ('almonds.jpg', 'almonds nuts raw bowl'),
        ('quinoa.jpg', 'quinoa seeds grain organic'),
        ('dark-chocolate.jpg', 'dark chocolate bar cocoa'),
        ('turmeric.jpg', 'turmeric powder spice jar'),
        ('coconut-oil.jpg', 'coconut oil jar organic'),
    ],
}

def download_from_pexels(query, output_path, api_key=None):
    """
    Download image from Pexels API
    Get free API key from: https://www.pexels.com/api/
    """
    if not api_key:
        print("  ⚠ No Pexels API key provided")
        return False
    
    headers = {'Authorization': api_key}
    search_url = f'https://api.pexels.com/v1/search?query={quote(query)}&per_page=1&orientation=square'
    
    try:
        response = requests.get(search_url, headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data['photos']:
                photo_url = data['photos'][0]['src']['large']  # or 'original' for higher quality
                
                # Download the actual image
                img_response = requests.get(photo_url, timeout=15, stream=True)
                if img_response.status_code == 200:
                    with open(output_path, 'wb') as f:
                        for chunk in img_response.iter_content(chunk_size=8192):
                            f.write(chunk)
                    return True
        return False
    except Exception as e:
        print(f"  ✗ Pexels error: {str(e)}")
        return False

def download_from_pixabay(query, output_path, api_key=None):
    """
    Download image from Pixabay API
    Get free API key from: https://pixabay.com/api/docs/
    """
    if not api_key:
        return False
    
    search_url = f'https://pixabay.com/api/?key={api_key}&q={quote(query)}&image_type=photo&per_page=3&safesearch=true'
    
    try:
        response = requests.get(search_url, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data['hits']:
                photo_url = data['hits'][0]['largeImageURL']
                
                # Download the actual image
                img_response = requests.get(photo_url, timeout=15, stream=True)
                if img_response.status_code == 200:
                    with open(output_path, 'wb') as f:
                        for chunk in img_response.iter_content(chunk_size=8192):
                            f.write(chunk)
                    return True
        return False
    except Exception as e:
        print(f"  ✗ Pixabay error: {str(e)}")
        return False

def download_from_lorem_picsum(output_path, seed=None):
    """
    Download from Lorem Picsum (no API key needed but random images)
    """
    url = f'https://picsum.photos/800/800?random={seed}' if seed else 'https://picsum.photos/800/800'
    
    try:
        response = requests.get(url, timeout=10, stream=True)
        if response.status_code == 200:
            with open(output_path, 'wb') as f:
                for chunk in response.iter_content(chunk_size=8192):
                    f.write(chunk)
            return True
        return False
    except Exception as e:
        print(f"  ✗ Lorem Picsum error: {str(e)}")
        return False

def create_directory_structure(base_path):
    """Create all necessary directories"""
    for category in PRODUCTS.keys():
        category_path = os.path.join(base_path, category)
        os.makedirs(category_path, exist_ok=True)
        print(f"✓ Created directory: {category_path}")

def download_all_images(base_path='frontend/public/images/products', pexels_key=None, pixabay_key=None, force=False):
    """
    Download all product images using available APIs
    
    Args:
        base_path: Directory to save images
        pexels_key: Pexels API key
        pixabay_key: Pixabay API key
        force: If True, overwrite existing images
    """
    print("Starting image download process...")
    print(f"Base path: {base_path}")
    if force:
        print("⚠ FORCE MODE: Will overwrite existing images!\n")
    else:
        print("📁 SAFE MODE: Will skip existing images\n")
    
    # Check available APIs
    apis_available = []
    if pexels_key:
        apis_available.append("Pexels")
    if pixabay_key:
        apis_available.append("Pixabay")
    
    if not apis_available:
        print("⚠ WARNING: No API keys provided!")
        print("\nTo download real product images, you need API keys from:")
        print("1. Pexels: https://www.pexels.com/api/")
        print("2. Pixabay: https://pixabay.com/api/docs/")
        print("\nBoth are FREE and take 2 minutes to get!")
        print("\nUsage: python script.py --pexels-key YOUR_KEY --pixabay-key YOUR_KEY")
        print("\nFalling back to random images from Lorem Picsum...\n")
    else:
        print(f"✓ Using APIs: {', '.join(apis_available)}\n")
    
    # Create directory structure
    create_directory_structure(base_path)
    print()
    
    total_images = sum(len(products) for products in PRODUCTS.values())
    current = 0
    success_count = 0
    fail_count = 0
    
    # Download images for each category
    for category, products in PRODUCTS.items():
        print(f"\n{'='*60}")
        print(f"Processing category: {category.upper()}")
        print(f"{'='*60}")
        
        for filename, query in products:
            current += 1
            output_path = os.path.join(base_path, category, filename)
            
            # Skip if file already exists (unless force mode)
            if os.path.exists(output_path) and not force:
                print(f"⊘ Skipped (already exists): {output_path}")
                success_count += 1
                continue
            elif os.path.exists(output_path) and force:
                print(f"⚠ Overwriting existing file: {output_path}")
            
            print(f"\n[{current}/{total_images}] Downloading: {filename}")
            print(f"  Search: {query}")
            
            success = False
            
            # Try Pexels first
            if pexels_key:
                print("  → Trying Pexels...")
                success = download_from_pexels(query, output_path, pexels_key)
                if success:
                    print(f"  ✓ Downloaded from Pexels")
            
            # Try Pixabay if Pexels failed
            if not success and pixabay_key:
                print("  → Trying Pixabay...")
                success = download_from_pixabay(query, output_path, pixabay_key)
                if success:
                    print(f"  ✓ Downloaded from Pixabay")
            
            # Fallback to Lorem Picsum (random images)
            if not success:
                print("  → Using Lorem Picsum (random image)...")
                success = download_from_lorem_picsum(output_path, seed=current)
                if success:
                    print(f"  ⚠ Downloaded random image (no matching product)")
            
            if success:
                success_count += 1
            else:
                print(f"  ✗ Failed to download")
                fail_count += 1
            
            # Rate limiting
            time.sleep(1)
    
    # Summary
    print(f"\n{'='*60}")
    print("DOWNLOAD SUMMARY")
    print(f"{'='*60}")
    print(f"Total images: {total_images}")
    print(f"Successfully downloaded: {success_count}")
    print(f"Failed: {fail_count}")
    print(f"Success rate: {(success_count/total_images)*100:.1f}%")
    
    if not (pexels_key or pixabay_key):
        print(f"\n⚠ Note: Random images were used. Get API keys for real product images!")
        print("   Pexels API: https://www.pexels.com/api/")
        print("   Pixabay API: https://pixabay.com/api/docs/")
    
    print(f"\nAll images saved to: {os.path.abspath(base_path)}")

if __name__ == "__main__":
    import argparse
    
    parser = argparse.ArgumentParser(description='Download real product images')
    parser.add_argument('--base-path', default='frontend/public/images/products',
                      help='Base directory path for images')
    parser.add_argument('--pexels-key', help='Pexels API key (get free at pexels.com/api)')
    parser.add_argument('--pixabay-key', help='Pixabay API key (get free at pixabay.com/api/docs)')
    parser.add_argument('--force', action='store_true',
                      help='Overwrite existing images (default: skip existing files)')
    
    args = parser.parse_args()
    
    print("""
    ╔═══════════════════════════════════════════════════════════╗
    ║     REAL PRODUCT IMAGE DOWNLOADER                         ║
    ║     Downloads actual product photos from stock APIs       ║
    ╚═══════════════════════════════════════════════════════════╝
    """)
    
    download_all_images(args.base_path, args.pexels_key, args.pixabay_key, args.force)
    
    print("\n✨ Process completed! ✨\n")