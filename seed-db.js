const mongoose = require('mongoose');

const products = [
  // Electronics (30 products)
  { name: 'Samsung Galaxy S24 Ultra', description: 'Latest flagship smartphone with 200MP camera, Snapdragon 8 Gen 3', price: 124999, category: 'Electronics', stock: 50, image: '/images/products/electronics/samsung-s24-ultra.jpg' },
  { name: 'iPhone 15 Pro Max', description: 'Apple iPhone with A17 Pro chip, 48MP camera', price: 159900, category: 'Electronics', stock: 30, image: '/images/products/electronics/iphone-15-pro-max.jpg' },
  { name: 'Sony WH-1000XM5 Headphones', description: 'Premium noise-cancelling wireless headphones with 30-hour battery', price: 28990, category: 'Electronics', stock: 75, image: '/images/products/electronics/sony-wh1000xm5.jpg' },
  { name: 'MacBook Pro 16" M3 Max', description: '16-inch MacBook Pro with M3 Max chip, 36GB RAM, 1TB SSD', price: 349900, category: 'Electronics', stock: 20, image: '/images/products/electronics/macbook-pro-16.jpg' },
  { name: 'Samsung 55" QLED 4K TV', description: '55-inch QLED 4K Smart TV with HDR10+', price: 89999, category: 'Electronics', stock: 40, image: '/images/products/electronics/samsung-55-qled.jpg' },
  { name: 'iPad Pro 12.9" M2', description: '12.9-inch iPad Pro with M2 chip, 256GB storage', price: 109900, category: 'Electronics', stock: 35, image: '/images/products/electronics/ipad-pro-12.9.jpg' },
  { name: 'Dell XPS 15 Laptop', description: '15.6-inch laptop with Intel i7, 16GB RAM, 512GB SSD', price: 149990, category: 'Electronics', stock: 25, image: '/images/products/electronics/dell-xps-15.jpg' },
  { name: 'Canon EOS R6 Mark II', description: 'Full-frame mirrorless camera, 24MP, 4K video', price: 219990, category: 'Electronics', stock: 15, image: '/images/products/electronics/canon-eos-r6.jpg' },
  { name: 'Apple Watch Series 9', description: '45mm GPS + Cellular, Always-On Retina display', price: 49900, category: 'Electronics', stock: 60, image: '/images/products/electronics/apple-watch-9.jpg' },
  { name: 'Sony PlayStation 5', description: 'PS5 Console with DualSense controller, 825GB SSD', price: 54990, category: 'Electronics', stock: 45, image: '/images/products/electronics/ps5.jpg' },
  { name: 'Google Pixel 8 Pro', description: 'Google Pixel 8 Pro with advanced AI features', price: 99999, category: 'Electronics', stock: 40, image: '/images/products/electronics/pixel-8-pro.jpg' },
  { name: 'Samsung Galaxy Buds Pro', description: 'True wireless earbuds with ANC, 26-hour battery', price: 12999, category: 'Electronics', stock: 85, image: '/images/products/electronics/galaxy-buds.jpg' },
  { name: 'Xbox Series X', description: 'Xbox Series X console, 1TB storage', price: 49999, category: 'Electronics', stock: 50, image: '/images/products/electronics/xbox-series-x.jpg' },
  { name: 'LG OLED 65" TV', description: '65-inch OLED 4K Smart TV with Dolby Vision', price: 149999, category: 'Electronics', stock: 30, image: '/images/products/electronics/lg-oled-65.jpg' },
  { name: 'Lenovo ThinkPad X1', description: 'Premium business laptop, Intel i9, 32GB RAM', price: 179900, category: 'Electronics', stock: 20, image: '/images/products/electronics/thinkpad-x1.jpg' },
  { name: 'DJI Mavic 3 Drone', description: 'Premium drone with 4/3 Hasselblad camera', price: 189999, category: 'Electronics', stock: 12, image: '/images/products/electronics/dji-mavic-3.jpg' },
  { name: 'Bose QuietComfort 45', description: 'Noise-cancelling headphones with 24-hour battery', price: 38500, category: 'Electronics', stock: 55, image: '/images/products/electronics/bose-qc45.jpg' },
  { name: 'GoPro Hero 12', description: '5.3K camera for action and adventure', price: 44900, category: 'Electronics', stock: 70, image: '/images/products/electronics/gopro-hero-12.jpg' },
  { name: 'Asus ROG Gaming Laptop', description: '17-inch gaming laptop, RTX 4090, Intel i9', price: 299999, category: 'Electronics', stock: 18, image: '/images/products/electronics/asus-rog.jpg' },
  { name: 'Kindle Paperwhite', description: 'E-reader with adjustable warm light', price: 15999, category: 'Electronics', stock: 100, image: '/images/products/electronics/kindle-paperwhite.jpg' },
  { name: 'Meta Quest 3', description: 'Advanced VR headset with 128GB storage', price: 49999, category: 'Electronics', stock: 35, image: '/images/products/electronics/meta-quest-3.jpg' },
  { name: 'Samsung Galaxy Tab S9', description: '11-inch tablet with S Pen, 256GB storage', price: 79999, category: 'Electronics', stock: 45, image: '/images/products/electronics/galaxy-tab-s9.jpg' },
  { name: 'SteelSeries Apex Pro Keyboard', description: 'Premium mechanical gaming keyboard', price: 24999, category: 'Electronics', stock: 65, image: '/images/products/electronics/steelseries-apex.jpg' },
  { name: 'Logitech MX Master 3', description: 'Advanced wireless mouse for professionals', price: 9999, category: 'Electronics', stock: 90, image: '/images/products/electronics/logitech-mx.jpg' },
  { name: 'Nvidia RTX 4080 GPU', description: 'High-end graphics card for gaming and AI', price: 139999, category: 'Electronics', stock: 25, image: '/images/products/electronics/rtx-4080.jpg' },
  { name: 'Seagate Barracuda Pro 12TB', description: 'External HDD 12TB storage', price: 24999, category: 'Electronics', stock: 40, image: '/images/products/electronics/seagate-12tb.jpg' },
  { name: 'Corsair K95 Platinum RGB', description: 'Mechanical keyboard with 8 programmable keys', price: 27999, category: 'Electronics', stock: 50, image: '/images/products/electronics/corsair-k95.jpg' },
  { name: 'BenQ PD2700U Monitor', description: '27-inch professional grade monitor', price: 89999, category: 'Electronics', stock: 30, image: '/images/products/electronics/benq-pd2700u.jpg' },
  { name: 'Dell Ultrawide 49" Monitor', description: '49-inch curved ultrawide gaming monitor', price: 179999, category: 'Electronics', stock: 15, image: '/images/products/electronics/dell-ultrawide.jpg' },
  { name: 'Razer DeathAdder V3', description: 'Gaming mouse with Focus Pro 30K sensor', price: 8999, category: 'Electronics', stock: 75, image: '/images/products/electronics/razer-deathadder.jpg' },

  // Home & Kitchen (25 products)
  { name: 'Non-Stick Cookware Set', description: '10-piece non-stick cookware set with glass lids', price: 4999, category: 'Home & Kitchen', stock: 100, image: '/images/products/home-kitchen/cookware-set.jpg' },
  { name: 'Memory Foam Mattress', description: 'King size memory foam mattress with cooling gel', price: 24999, category: 'Home & Kitchen', stock: 50, image: '/images/products/home-kitchen/mattress.jpg' },
  { name: 'Robot Vacuum Cleaner', description: 'Smart robot vacuum with app control, auto-charging', price: 19999, category: 'Home & Kitchen', stock: 40, image: '/images/products/home-kitchen/robot-vacuum.jpg' },
  { name: 'Air Fryer 5.5L', description: 'Digital air fryer with temperature control', price: 5999, category: 'Home & Kitchen', stock: 80, image: '/images/products/home-kitchen/air-fryer.jpg' },
  { name: 'Coffee Maker Machine', description: 'Espresso coffee maker with milk frother', price: 8999, category: 'Home & Kitchen', stock: 60, image: '/images/products/home-kitchen/coffee-maker.jpg' },
  { name: 'Dining Table Set', description: '6-seater wooden dining table with 6 chairs', price: 34999, category: 'Home & Kitchen', stock: 30, image: '/images/products/home-kitchen/dining-set.jpg' },
  { name: 'LED Ceiling Light', description: '36W LED ceiling light with remote control, dimmable', price: 2999, category: 'Home & Kitchen', stock: 120, image: '/images/products/home-kitchen/led-light.jpg' },
  { name: 'Water Purifier RO+UV', description: '7-stage RO+UV water purifier with TDS controller', price: 14999, category: 'Home & Kitchen', stock: 45, image: '/images/products/home-kitchen/water-purifier.jpg' },
  { name: 'Microwave Oven 32L', description: 'Convection microwave with grill', price: 12999, category: 'Home & Kitchen', stock: 70, image: '/images/products/home-kitchen/microwave.jpg' },
  { name: 'Washing Machine 8kg', description: 'Fully automatic front load washing machine', price: 32999, category: 'Home & Kitchen', stock: 35, image: '/images/products/home-kitchen/washing-machine.jpg' },
  { name: 'Refrigerator 500L', description: 'Side-by-side refrigerator with ice maker', price: 89999, category: 'Home & Kitchen', stock: 20, image: '/images/products/home-kitchen/refrigerator.jpg' },
  { name: 'Dishwasher 14 Place', description: 'Automatic dishwasher with energy saving mode', price: 24999, category: 'Home & Kitchen', stock: 25, image: '/images/products/home-kitchen/dishwasher.jpg' },
  { name: 'Induction Cooktop', description: '4-burner induction cooktop with touch control', price: 9999, category: 'Home & Kitchen', stock: 50, image: '/images/products/home-kitchen/induction-cooktop.jpg' },
  { name: 'Bed Frame King Size', description: 'Solid wood bed frame with storage', price: 19999, category: 'Home & Kitchen', stock: 40, image: '/images/products/home-kitchen/bed-frame.jpg' },
  { name: 'Sofa 3-Seater', description: 'Premium fabric 3-seater sofa with cushions', price: 39999, category: 'Home & Kitchen', stock: 30, image: '/images/products/home-kitchen/sofa-3seater.jpg' },
  { name: 'Wall Mounted Shelves', description: '3-tier floating shelves with metal bracket', price: 2999, category: 'Home & Kitchen', stock: 150, image: '/images/products/home-kitchen/wall-shelves.jpg' },
  { name: 'Kitchen Island Cart', description: 'Stainless steel kitchen island with wheels', price: 7999, category: 'Home & Kitchen', stock: 60, image: '/images/products/home-kitchen/kitchen-island.jpg' },
  { name: 'Blender Pro 2000W', description: 'High-speed blender with 10 speed settings', price: 4999, category: 'Home & Kitchen', stock: 75, image: '/images/products/home-kitchen/blender-pro.jpg' },
  { name: 'Toaster Oven Convection', description: '25L convection toaster oven', price: 5999, category: 'Home & Kitchen', stock: 65, image: '/images/products/home-kitchen/toaster-oven.jpg' },
  { name: 'Pressure Cooker 10L', description: 'Electric pressure cooker with multiple presets', price: 6999, category: 'Home & Kitchen', stock: 80, image: '/images/products/home-kitchen/pressure-cooker.jpg' },
  { name: 'Knife Set 12 Pieces', description: 'Stainless steel knife set with wooden block', price: 3999, category: 'Home & Kitchen', stock: 100, image: '/images/products/home-kitchen/knife-set.jpg' },
  { name: 'Vacuum Cleaner Upright', description: 'Cordless upright vacuum with HEPA filter', price: 9999, category: 'Home & Kitchen', stock: 55, image: '/images/products/home-kitchen/vacuum-upright.jpg' },
  { name: 'Air Humidifier 5L', description: 'Ultrasonic humidifier with aromatherapy', price: 3999, category: 'Home & Kitchen', stock: 85, image: '/images/products/home-kitchen/humidifier.jpg' },
  { name: 'Heater Space 1500W', description: 'Portable space heater with thermostat', price: 2999, category: 'Home & Kitchen', stock: 70, image: '/images/products/home-kitchen/heater-space.jpg' },
  { name: 'Fan Ceiling 3 Blade', description: 'Energy efficient ceiling fan with remote', price: 3499, category: 'Home & Kitchen', stock: 95, image: '/images/products/home-kitchen/fan-ceiling.jpg' },

  // Books (25 products)
  { name: 'The Psychology of Money', description: 'Hardcover book by Morgan Housel', price: 499, category: 'Books', stock: 500, image: '/images/products/books/psychology-money.jpg' },
  { name: 'Atomic Habits', description: 'Paperback by James Clear', price: 399, category: 'Books', stock: 600, image: '/images/products/books/atomic-habits.jpg' },
  { name: 'The 7 Habits of Highly Effective People', description: 'Classic self-help by Stephen R. Covey', price: 599, category: 'Books', stock: 400, image: '/images/products/books/7-habits.jpg' },
  { name: 'The Alchemist', description: 'Fiction by Paulo Coelho', price: 349, category: 'Books', stock: 550, image: '/images/products/books/alchemist.jpg' },
  { name: 'Sapiens', description: 'History by Yuval Noah Harari', price: 599, category: 'Books', stock: 300, image: '/images/products/books/sapiens.jpg' },
  { name: 'Think and Grow Rich', description: 'Self-help classic by Napoleon Hill', price: 449, category: 'Books', stock: 480, image: '/images/products/books/think-grow-rich.jpg' },
  { name: 'The Power of Now', description: 'Self-help by Eckhart Tolle', price: 499, category: 'Books', stock: 420, image: '/images/products/books/power-now.jpg' },
  { name: 'The Subtle Art of Not Giving a F*ck', description: 'Counterintuitive self-help by Mark Manson', price: 449, category: 'Books', stock: 520, image: '/images/products/books/subtle-art.jpg' },
  { name: 'Rich Dad Poor Dad', description: 'Finance by Robert Kiyosaki', price: 399, category: 'Books', stock: 600, image: '/images/products/books/rich-dad.jpg' },
  { name: 'Ikigai', description: 'Japanese concept of finding purpose', price: 599, category: 'Books', stock: 350, image: '/images/products/books/ikigai.jpg' },
  { name: '1984', description: 'Dystopian fiction by George Orwell', price: 449, category: 'Books', stock: 400, image: '/images/products/books/1984.jpg' },
  { name: 'The Great Gatsby', description: 'Classic fiction by F. Scott Fitzgerald', price: 399, category: 'Books', stock: 450, image: '/images/products/books/great-gatsby.jpg' },
  { name: 'To Kill a Mockingbird', description: 'Classic by Harper Lee', price: 399, category: 'Books', stock: 380, image: '/images/products/books/mockingbird.jpg' },
  { name: 'The Hobbit', description: 'Fantasy by J.R.R. Tolkien', price: 549, category: 'Books', stock: 300, image: '/images/products/books/hobbit.jpg' },
  { name: 'Harry Potter Series', description: '7-book collection by J.K. Rowling', price: 3999, category: 'Books', stock: 150, image: '/images/products/books/harry-potter.jpg' },
  { name: 'The Catcher in the Rye', description: 'Classic fiction by J.D. Salinger', price: 399, category: 'Books', stock: 320, image: '/images/products/books/catcher-rye.jpg' },
  { name: 'Pride and Prejudice', description: 'Classic romance by Jane Austen', price: 349, category: 'Books', stock: 380, image: '/images/products/books/pride-prejudice.jpg' },
  { name: 'The Lord of the Rings', description: 'Epic fantasy by J.R.R. Tolkien', price: 1299, category: 'Books', stock: 200, image: '/images/products/books/lord-rings.jpg' },
  { name: 'Educated', description: 'Memoir by Tara Westover', price: 599, category: 'Books', stock: 280, image: '/images/products/books/educated.jpg' },
  { name: 'Becoming', description: 'Memoir by Michelle Obama', price: 699, category: 'Books', stock: 250, image: '/images/products/books/becoming.jpg' },
  { name: 'Dune', description: 'Science fiction by Frank Herbert', price: 499, category: 'Books', stock: 320, image: '/images/products/books/dune.jpg' },
  { name: 'The Midnight Library', description: 'Fiction by Matt Haig', price: 549, category: 'Books', stock: 400, image: '/images/products/books/midnight-library.jpg' },
  { name: 'Atomic Thinking', description: 'Business by James Clear', price: 499, category: 'Books', stock: 350, image: '/images/products/books/atomic-thinking.jpg' },
  { name: 'Deep Work', description: 'Productivity by Cal Newport', price: 549, category: 'Books', stock: 280, image: '/images/products/books/deep-work.jpg' },
  { name: 'The Lean Startup', description: 'Business by Eric Ries', price: 499, category: 'Books', stock: 300, image: '/images/products/books/lean-startup.jpg' },

  // Fashion (20 products)
  { name: 'Men\'s Premium Cotton T-Shirt', description: '100% premium cotton t-shirt', price: 1299, category: 'Fashion', stock: 200, image: '/images/products/fashion/mens-tshirt.jpg' },
  { name: 'Women\'s Designer Silk Saree', description: 'Handwoven silk saree with zari work', price: 8999, category: 'Fashion', stock: 50, image: '/images/products/fashion/silk-saree.jpg' },
  { name: 'Leather Jacket for Men', description: 'Genuine leather jacket with quilted lining', price: 12999, category: 'Fashion', stock: 80, image: '/images/products/fashion/leather-jacket.jpg' },
  { name: 'Women\'s High Heel Sandals', description: 'Designer high heel sandals with padding', price: 3499, category: 'Fashion', stock: 120, image: '/images/products/fashion/heels-sandals.jpg' },
  { name: 'Men\'s Formal Suit', description: 'Premium wool blend suit, tailored fit', price: 15999, category: 'Fashion', stock: 60, image: '/images/products/fashion/mens-suit.jpg' },
  { name: 'Designer Handbag for Women', description: 'Leather handbag with multiple compartments', price: 5999, category: 'Fashion', stock: 90, image: '/images/products/fashion/designer-handbag.jpg' },
  { name: 'Men\'s Sports Shoes', description: 'Running shoes with cushioned sole', price: 4499, category: 'Fashion', stock: 150, image: '/images/products/fashion/sports-shoes.jpg' },
  { name: 'Women\'s Designer Kurti', description: 'Cotton kurti with embroidery work', price: 1999, category: 'Fashion', stock: 180, image: '/images/products/fashion/designer-kurti.jpg' },
  { name: 'Men\'s Wristwatch', description: 'Stainless steel wristwatch with leather strap', price: 7999, category: 'Fashion', stock: 100, image: '/images/products/fashion/mens-watch.jpg' },
  { name: 'Women\'s Pearl Necklace Set', description: 'Authentic pearl necklace with matching earrings', price: 12999, category: 'Fashion', stock: 40, image: '/images/products/fashion/pearl-necklace.jpg' },
  { name: 'Denim Jeans for Men', description: 'Classic slim fit denim jeans', price: 2999, category: 'Fashion', stock: 220, image: '/images/products/fashion/denim-jeans.jpg' },
  { name: 'Women\'s Yoga Pants', description: 'High-waist yoga pants with pockets', price: 2499, category: 'Fashion', stock: 160, image: '/images/products/fashion/yoga-pants.jpg' },
  { name: 'Casual Sneakers', description: 'Comfortable casual sneaker shoes', price: 3999, category: 'Fashion', stock: 200, image: '/images/products/fashion/casual-sneakers.jpg' },
  { name: 'Winter Jacket for Women', description: 'Warm winter jacket with insulation', price: 9999, category: 'Fashion', stock: 70, image: '/images/products/fashion/winter-jacket.jpg' },
  { name: 'Men\'s Polo Shirt', description: 'Classic cotton polo shirt', price: 1999, category: 'Fashion', stock: 180, image: '/images/products/fashion/polo-shirt.jpg' },
  { name: 'Women\'s Saree Blouse', description: 'Silk blouse for traditional saree', price: 1499, category: 'Fashion', stock: 140, image: '/images/products/fashion/saree-blouse.jpg' },
  { name: 'Sports Shoes for Women', description: 'Athletic shoes with gel cushioning', price: 4999, category: 'Fashion', stock: 130, image: '/images/products/fashion/sports-shoes-women.jpg' },
  { name: 'Men\'s Cargo Shorts', description: 'Comfortable cargo shorts with pockets', price: 1899, category: 'Fashion', stock: 170, image: '/images/products/fashion/cargo-shorts.jpg' },
  { name: 'Women\'s Evening Dress', description: 'Elegant evening dress for special occasions', price: 8999, category: 'Fashion', stock: 50, image: '/images/products/fashion/evening-dress.jpg' },
  { name: 'Baseball Cap', description: 'Classic cotton baseball cap', price: 899, category: 'Fashion', stock: 250, image: '/images/products/fashion/baseball-cap.jpg' },
];

async function seedDatabase() {
  try {
    await mongoose.connect('mongodb://ecommerce_user:ecommerce_pass@localhost:27017/ecommerce_catalog?authSource=admin');
    console.log('✓ Connected to MongoDB');

    const db = mongoose.connection;
    const productsCollection = db.collection('products');
    
    // Clear existing products
    await productsCollection.deleteMany({});
    console.log('✓ Cleared existing products');
    
    // Insert new products
    const result = await productsCollection.insertMany(products);
    console.log(`✓ Inserted ${result.insertedIds.length} products`);
    
    // Verify and display breakdown
    const count = await productsCollection.countDocuments();
    console.log(`✓ Total products in database: ${count}`);
    
    // Show category breakdown
    const categories = await productsCollection.distinct('category');
    console.log(`✓ Categories: ${categories.join(', ')}`);
    
    for (const category of categories) {
      const categoryCount = await productsCollection.countDocuments({ category });
      console.log(`  - ${category}: ${categoryCount} products`);
    }
    
    await mongoose.disconnect();
    console.log('✓ Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('✗ Error:', error.message);
    process.exit(1);
  }
}

seedDatabase();
