const mongoose = require('mongoose');

const products = [
  // Electronics (10 images)
  { name: 'Samsung Galaxy S24 Ultra', description: 'Latest flagship smartphone with 200MP camera', price: 124999, category: 'Electronics', stock: 50, image: '/images/products/electronics/samsung-s24-ultra.jpg' },
  { name: 'iPhone 15 Pro Max', description: 'Apple iPhone with A17 Pro chip, 48MP camera', price: 159900, category: 'Electronics', stock: 30, image: '/images/products/electronics/iphone-15-pro-max.jpg' },
  { name: 'Sony WH-1000XM5 Headphones', description: 'Premium noise-cancelling wireless headphones', price: 28990, category: 'Electronics', stock: 75, image: '/images/products/electronics/sony-wh1000xm5.jpg' },
  { name: 'MacBook Pro 16" M3 Max', description: '16-inch MacBook Pro with M3 Max chip', price: 349900, category: 'Electronics', stock: 20, image: '/images/products/electronics/macbook-pro-16.jpg' },
  { name: 'Samsung 55" QLED 4K TV', description: '55-inch QLED 4K Smart TV', price: 89999, category: 'Electronics', stock: 40, image: '/images/products/electronics/samsung-55-qled.jpg' },
  { name: 'iPad Pro 12.9" M2', description: '12.9-inch iPad Pro with M2 chip', price: 109900, category: 'Electronics', stock: 35, image: '/images/products/electronics/ipad-pro-12.9.jpg' },
  { name: 'Dell XPS 15 Laptop', description: '15.6-inch laptop with Intel i7, 16GB RAM', price: 149990, category: 'Electronics', stock: 25, image: '/images/products/electronics/dell-xps-15.jpg' },
  { name: 'Canon EOS R6 Mark II', description: 'Full-frame mirrorless camera, 24MP', price: 219990, category: 'Electronics', stock: 15, image: '/images/products/electronics/canon-eos-r6.jpg' },
  { name: 'Apple Watch Series 9', description: '45mm GPS + Cellular, Always-On display', price: 49900, category: 'Electronics', stock: 60, image: '/images/products/electronics/apple-watch-9.jpg' },
  { name: 'Sony PlayStation 5', description: 'PS5 Console with DualSense controller', price: 54990, category: 'Electronics', stock: 45, image: '/images/products/electronics/ps5.jpg' },

  // Fashion (10 images)
  { name: 'Men\'s Premium Cotton T-Shirt', description: '100% premium cotton t-shirt', price: 1299, category: 'Fashion', stock: 200, image: '/images/products/fashion/mens-tshirt.jpg' },
  { name: 'Women\'s Designer Silk Saree', description: 'Handwoven silk saree with zari work', price: 8999, category: 'Fashion', stock: 50, image: '/images/products/fashion/silk-saree.jpg' },
  { name: 'Leather Jacket for Men', description: 'Genuine leather jacket with quilted lining', price: 12999, category: 'Fashion', stock: 80, image: '/images/products/fashion/leather-jacket.jpg' },
  { name: 'Women\'s High Heel Sandals', description: 'Designer high heel sandals', price: 3499, category: 'Fashion', stock: 120, image: '/images/products/fashion/heels-sandals.jpg' },
  { name: 'Men\'s Formal Suit', description: 'Premium wool blend suit', price: 15999, category: 'Fashion', stock: 60, image: '/images/products/fashion/mens-suit.jpg' },
  { name: 'Designer Handbag for Women', description: 'Leather handbag with compartments', price: 5999, category: 'Fashion', stock: 90, image: '/images/products/fashion/designer-handbag.jpg' },
  { name: 'Men\'s Sports Shoes', description: 'Running shoes with cushioned sole', price: 4499, category: 'Fashion', stock: 150, image: '/images/products/fashion/sports-shoes.jpg' },
  { name: 'Women\'s Designer Kurti', description: 'Cotton kurti with embroidery work', price: 1999, category: 'Fashion', stock: 180, image: '/images/products/fashion/designer-kurti.jpg' },
  { name: 'Men\'s Wristwatch', description: 'Stainless steel wristwatch with leather strap', price: 7999, category: 'Fashion', stock: 100, image: '/images/products/fashion/mens-watch.jpg' },
  { name: 'Women\'s Pearl Necklace Set', description: 'Authentic pearl necklace with earrings', price: 12999, category: 'Fashion', stock: 40, image: '/images/products/fashion/pearl-necklace.jpg' },

  // Home & Kitchen (10 images)
  { name: 'Non-Stick Cookware Set', description: '10-piece non-stick cookware set', price: 4999, category: 'Home & Kitchen', stock: 100, image: '/images/products/home-kitchen/cookware-set.jpg' },
  { name: 'Memory Foam Mattress', description: 'King size memory foam mattress', price: 24999, category: 'Home & Kitchen', stock: 50, image: '/images/products/home-kitchen/mattress.jpg' },
  { name: 'Robot Vacuum Cleaner', description: 'Smart robot vacuum with auto-charging', price: 19999, category: 'Home & Kitchen', stock: 40, image: '/images/products/home-kitchen/robot-vacuum.jpg' },
  { name: 'Air Fryer 5.5L', description: 'Digital air fryer with temperature control', price: 5999, category: 'Home & Kitchen', stock: 80, image: '/images/products/home-kitchen/air-fryer.jpg' },
  { name: 'Coffee Maker Machine', description: 'Espresso coffee maker with milk frother', price: 8999, category: 'Home & Kitchen', stock: 60, image: '/images/products/home-kitchen/coffee-maker.jpg' },
  { name: 'Dining Table Set', description: '6-seater wooden dining table with 6 chairs', price: 34999, category: 'Home & Kitchen', stock: 30, image: '/images/products/home-kitchen/dining-set.jpg' },
  { name: 'LED Ceiling Light', description: '36W LED ceiling light with remote control', price: 2999, category: 'Home & Kitchen', stock: 120, image: '/images/products/home-kitchen/led-light.jpg' },
  { name: 'Water Purifier RO+UV', description: '7-stage RO+UV water purifier', price: 14999, category: 'Home & Kitchen', stock: 45, image: '/images/products/home-kitchen/water-purifier.jpg' },
  { name: 'Microwave Oven 32L', description: 'Convection microwave with grill', price: 12999, category: 'Home & Kitchen', stock: 70, image: '/images/products/home-kitchen/microwave.jpg' },
  { name: 'Washing Machine 8kg', description: 'Fully automatic front load washing machine', price: 32999, category: 'Home & Kitchen', stock: 35, image: '/images/products/home-kitchen/washing-machine.jpg' },

  // Books (10 images)
  { name: 'The Psychology of Money', description: 'Hardcover book by Morgan Housel', price: 499, category: 'Books', stock: 500, image: '/images/products/books/psychology-money.jpg' },
  { name: 'Atomic Habits', description: 'Paperback by James Clear', price: 399, category: 'Books', stock: 600, image: '/images/products/books/atomic-habits.jpg' },
  { name: 'The 7 Habits of Highly Effective People', description: 'Classic by Stephen R. Covey', price: 599, category: 'Books', stock: 400, image: '/images/products/books/7-habits.jpg' },
  { name: 'The Alchemist', description: 'Fiction by Paulo Coelho', price: 349, category: 'Books', stock: 550, image: '/images/products/books/alchemist.jpg' },
  { name: 'Sapiens', description: 'History by Yuval Noah Harari', price: 599, category: 'Books', stock: 300, image: '/images/products/books/sapiens.jpg' },
  { name: 'Think and Grow Rich', description: 'Self-help by Napoleon Hill', price: 449, category: 'Books', stock: 480, image: '/images/products/books/think-grow-rich.jpg' },
  { name: 'The Power of Now', description: 'Self-help by Eckhart Tolle', price: 499, category: 'Books', stock: 420, image: '/images/products/books/power-now.jpg' },
  { name: 'The Subtle Art of Not Giving a F*ck', description: 'Counterintuitive self-help', price: 449, category: 'Books', stock: 520, image: '/images/products/books/subtle-art.jpg' },
  { name: 'Rich Dad Poor Dad', description: 'Finance by Robert Kiyosaki', price: 399, category: 'Books', stock: 600, image: '/images/products/books/rich-dad.jpg' },
  { name: 'Ikigai', description: 'Japanese concept of finding purpose', price: 599, category: 'Books', stock: 350, image: '/images/products/books/ikigai.jpg' },

  // Groceries (10 images)
  { name: 'Almonds 1kg', description: 'Premium quality dry almonds', price: 899, category: 'Groceries', stock: 300, image: '/images/products/groceries/almonds.jpg' },
  { name: 'Basmati Rice 10kg', description: 'Long grain Basmati rice', price: 599, category: 'Groceries', stock: 200, image: '/images/products/groceries/basmati-rice.jpg' },
  { name: 'Coconut Oil 500ml', description: 'Organic cold-pressed coconut oil', price: 349, category: 'Groceries', stock: 250, image: '/images/products/groceries/coconut-oil.jpg' },
  { name: 'Dark Chocolate 100g', description: '70% cocoa dark chocolate', price: 299, category: 'Groceries', stock: 400, image: '/images/products/groceries/dark-chocolate.jpg' },
  { name: 'Green Tea 25 Bags', description: 'Premium organic green tea', price: 199, category: 'Groceries', stock: 350, image: '/images/products/groceries/green-tea.jpg' },
  { name: 'Honey 500ml', description: 'Pure natural honey', price: 449, category: 'Groceries', stock: 200, image: '/images/products/groceries/honey.jpg' },
  { name: 'Olive Oil 500ml', description: 'Extra virgin olive oil', price: 799, category: 'Groceries', stock: 150, image: '/images/products/groceries/olive-oil.jpg' },
  { name: 'Quinoa 1kg', description: 'Organic white quinoa', price: 699, category: 'Groceries', stock: 120, image: '/images/products/groceries/quinoa.jpg' },
  { name: 'Turmeric 100g', description: 'Organic turmeric powder', price: 149, category: 'Groceries', stock: 500, image: '/images/products/groceries/turmeric.jpg' },
  { name: 'Wheat Flour 5kg', description: 'Refined wheat flour', price: 249, category: 'Groceries', stock: 400, image: '/images/products/groceries/wheat-flour.jpg' },

  // Health & Wellness (10 images)
  { name: 'BP Monitor Digital', description: 'Digital blood pressure monitor', price: 1999, category: 'Health', stock: 100, image: '/images/products/health/bp-monitor.jpg' },
  { name: 'First Aid Kit Complete', description: 'Complete first aid kit with supplies', price: 1499, category: 'Health', stock: 150, image: '/images/products/health/first-aid-kit.jpg' },
  { name: 'Foam Roller 33cm', description: 'Exercise foam roller for muscle relief', price: 999, category: 'Health', stock: 200, image: '/images/products/health/foam-roller.jpg' },
  { name: 'Massage Gun Professional', description: 'Powerful muscle massage gun', price: 4999, category: 'Health', stock: 80, image: '/images/products/health/massage-gun.jpg' },
  { name: 'Multivitamin Tablets 60', description: 'Daily multivitamin supplement', price: 449, category: 'Health', stock: 300, image: '/images/products/health/multivitamin.jpg' },
  { name: 'Protein Powder 1kg', description: 'Whey protein powder vanilla flavor', price: 1499, category: 'Health', stock: 200, image: '/images/products/health/protein-powder.jpg' },
  { name: 'Resistance Loops Set', description: 'Set of 5 resistance bands', price: 799, category: 'Health', stock: 250, image: '/images/products/health/resistance-loops.jpg' },
  { name: 'Digital Thermometer', description: 'Non-contact infrared thermometer', price: 599, category: 'Health', stock: 200, image: '/images/products/health/thermometer.jpg' },
  { name: 'Digital Weighing Scale', description: 'Smart body weight scale', price: 1299, category: 'Health', stock: 150, image: '/images/products/health/weighing-scale.jpg' },
  { name: 'Yoga Blocks Set 2 Pack', description: 'Foam yoga blocks for support', price: 599, category: 'Health', stock: 250, image: '/images/products/health/yoga-blocks.jpg' },

  // Sports (10 images)
  { name: 'Badminton Racket Set', description: 'Professional badminton racket pair', price: 1999, category: 'Sports', stock: 100, image: '/images/products/sports/badminton-racket.jpg' },
  { name: 'Cricket Bat English Willow', description: 'Premium cricket bat with cover', price: 2499, category: 'Sports', stock: 80, image: '/images/products/sports/cricket-bat.jpg' },
  { name: 'Cycling Helmet Safety', description: 'Advanced safety cycling helmet', price: 1499, category: 'Sports', stock: 120, image: '/images/products/sports/cycling-helmet.jpg' },
  { name: 'Dumbbells Set 20kg', description: 'Home gym dumbbell set', price: 3999, category: 'Sports', stock: 90, image: '/images/products/sports/dumbbells.jpg' },
  { name: 'Football Professional', description: 'Official size football ball', price: 799, category: 'Sports', stock: 150, image: '/images/products/sports/football.jpg' },
  { name: 'Resistance Bands Set 5', description: 'Elastic resistance band set', price: 599, category: 'Sports', stock: 200, image: '/images/products/sports/resistance-bands.jpg' },
  { name: 'Swimming Goggles Pro', description: 'Professional swimming goggles', price: 499, category: 'Sports', stock: 180, image: '/images/products/sports/swimming-goggles.jpg' },
  { name: 'Tennis Racket Graphite', description: 'Professional tennis racket', price: 3499, category: 'Sports', stock: 70, image: '/images/products/sports/tennis-racket.jpg' },
  { name: 'Treadmill Electric', description: 'Home electric treadmill machine', price: 24999, category: 'Sports', stock: 30, image: '/images/products/sports/treadmill.jpg' },
  { name: 'Yoga Mat Premium', description: 'Non-slip yoga mat with carrying strap', price: 1499, category: 'Sports', stock: 150, image: '/images/products/sports/yoga-mat.jpg' },

  // Toys (10 images)
  { name: 'Action Figures Set 10', description: 'Superhero action figures collection', price: 1999, category: 'Toys', stock: 100, image: '/images/products/toys/action-figures.jpg' },
  { name: 'Building Blocks 1000', description: 'Colorful building blocks set', price: 1499, category: 'Toys', stock: 120, image: '/images/products/toys/building-blocks.jpg' },
  { name: 'Chess Set Premium', description: 'Wooden premium chess set', price: 2499, category: 'Toys', stock: 80, image: '/images/products/toys/chess-set.jpg' },
  { name: 'Drone Mini 4K Camera', description: 'Mini drone with 4K camera', price: 9999, category: 'Toys', stock: 50, image: '/images/products/toys/drone.jpg' },
  { name: 'Electronic Keyboard 61 Keys', description: 'Portable music keyboard instrument', price: 4999, category: 'Toys', stock: 70, image: '/images/products/toys/keyboard.jpg' },
  { name: 'LEGO Classic Set', description: 'LEGO classic building set', price: 3999, category: 'Toys', stock: 90, image: '/images/products/toys/lego-classic.jpg' },
  { name: 'Monopoly Board Game', description: 'Classic Monopoly game', price: 1499, category: 'Toys', stock: 110, image: '/images/products/toys/monopoly.jpg' },
  { name: 'Puzzle 1000 Pieces', description: '1000 piece jigsaw puzzle', price: 799, category: 'Toys', stock: 150, image: '/images/products/toys/puzzle.jpg' },
  { name: 'RC Car Remote Control', description: 'High-speed RC car with remote', price: 2999, category: 'Toys', stock: 100, image: '/images/products/toys/rc-car.jpg' },
  { name: 'Rubik\'s Cube Speed', description: 'Speed cube for speedcubing', price: 499, category: 'Toys', stock: 200, image: '/images/products/toys/rubiks-cube.jpg' },

  // Automotive (10 images)
  { name: 'Seat Covers Set Full', description: 'Full car seat cover set', price: 2499, category: 'Automotive', stock: 80, image: '/images/products/automotive/seat-covers.jpg' },
  { name: 'Car Floor Mats', description: '4-piece car floor mat set', price: 1499, category: 'Automotive', stock: 120, image: '/images/products/automotive/floor-mats.jpg' },
  { name: 'Air Freshener Gel', description: 'Long-lasting car air freshener', price: 249, category: 'Automotive', stock: 400, image: '/images/products/automotive/air-freshener.jpg' },
  { name: 'Car Charger Dual USB', description: 'Dual USB car charger fast', price: 599, category: 'Automotive', stock: 300, image: '/images/products/automotive/car-charger.jpg' },
  { name: 'Dash Cam 1080P', description: 'Car dashboard camera 1080P', price: 3999, category: 'Automotive', stock: 100, image: '/images/products/automotive/dash-cam.jpg' },
  { name: 'Jump Starter Power Bank', description: 'Portable car jump starter', price: 3499, category: 'Automotive', stock: 110, image: '/images/products/automotive/jump-starter.jpg' },
  { name: 'Tire Pressure Gauge', description: 'Digital tire pressure gauge', price: 499, category: 'Automotive', stock: 250, image: '/images/products/automotive/tire-gauge.jpg' },
  { name: 'Phone Mount Dashboard', description: 'Car phone mount holder', price: 699, category: 'Automotive', stock: 350, image: '/images/products/automotive/phone-mount.jpg' },
  { name: 'Sunshade Windshield', description: 'Foldable car sunshade', price: 799, category: 'Automotive', stock: 200, image: '/images/products/automotive/sunshade.jpg' },
  { name: 'Car Vacuum Cleaner', description: 'Portable car vacuum cleaner', price: 1999, category: 'Automotive', stock: 90, image: '/images/products/automotive/car-vacuum.jpg' },

  // Beauty (10 images)
  { name: 'Anti-Aging Cream', description: 'Premium anti-aging face cream', price: 1599, category: 'Beauty', stock: 150, image: '/images/products/beauty/anti-aging-cream.jpg' },
  { name: 'Cleansing Brush Electric', description: 'Electric facial cleansing brush', price: 1999, category: 'Beauty', stock: 120, image: '/images/products/beauty/cleansing-brush.jpg' },
  { name: 'Face Mask Set 5', description: 'Assorted face mask collection', price: 799, category: 'Beauty', stock: 200, image: '/images/products/beauty/face-mask-set.jpg' },
  { name: 'Hair Straightener Ceramic', description: 'Professional ceramic hair straightener', price: 1299, category: 'Beauty', stock: 140, image: '/images/products/beauty/hair-straightener.jpg' },
  { name: 'Hair Trimmer Clipper', description: 'Cordless professional hair trimmer', price: 999, category: 'Beauty', stock: 180, image: '/images/products/beauty/hair-trimmer.jpg' },
  { name: 'Lipstick Set 12 Colors', description: 'Matte lipstick collection', price: 1499, category: 'Beauty', stock: 160, image: '/images/products/beauty/lipstick-set.jpg' },
  { name: 'Men\'s Perfume 100ml', description: 'Premium men\'s fragrance', price: 2499, category: 'Beauty', stock: 100, image: '/images/products/beauty/mens-perfume.jpg' },
  { name: 'Shampoo Set 3 Bottles', description: 'Hair shampoo collection set', price: 899, category: 'Beauty', stock: 250, image: '/images/products/beauty/shampoo-set.jpg' },
  { name: 'Sunscreen SPF 50', description: 'UV protection sunscreen lotion', price: 499, category: 'Beauty', stock: 300, image: '/images/products/beauty/sunscreen.jpg' },
  { name: 'Vitamin C Serum', description: 'Brightening vitamin C serum', price: 1799, category: 'Beauty', stock: 130, image: '/images/products/beauty/vitamin-c-serum.jpg' }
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
    console.log(`✓ Categories: ${categories.sort().join(', ')}`);
    
    for (const category of categories.sort()) {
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
