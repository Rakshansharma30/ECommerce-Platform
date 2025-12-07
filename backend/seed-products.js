const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  category: String,
  stock: Number,
  image: String,
  rating: { type: Number, default: 0 },
}, { timestamps: true });

const products = [
  // Electronics - 10 products
  { name: 'Samsung Galaxy S24 Ultra', description: 'Latest flagship smartphone with 200MP camera, Snapdragon 8 Gen 3, 12GB RAM, 256GB storage', price: 124999, category: 'Electronics', stock: 50, image: '/images/products/electronics/samsung-s24-ultra.jpg' },
  { name: 'iPhone 15 Pro Max', description: 'Apple iPhone with A17 Pro chip, 48MP camera, 256GB storage, Titanium design', price: 159900, category: 'Electronics', stock: 30, image: '/images/products/electronics/iphone-15-pro-max.jpg' },
  { name: 'Sony WH-1000XM5 Headphones', description: 'Premium noise-cancelling wireless headphones with 30-hour battery', price: 28990, category: 'Electronics', stock: 75, image: '/images/products/electronics/sony-wh1000xm5.jpg' },
  { name: 'MacBook Pro 16" M3 Max', description: '16-inch MacBook Pro with M3 Max chip, 36GB RAM, 1TB SSD', price: 349900, category: 'Electronics', stock: 20, image: '/images/products/electronics/macbook-pro-16.jpg' },
  { name: 'Samsung 55" QLED 4K TV', description: '55-inch QLED 4K Smart TV with HDR10+, Quantum Processor', price: 89999, category: 'Electronics', stock: 40, image: '/images/products/electronics/samsung-55-qled.jpg' },
  { name: 'iPad Pro 12.9" M2', description: '12.9-inch iPad Pro with M2 chip, 256GB storage, Liquid Retina display', price: 109900, category: 'Electronics', stock: 35, image: '/images/products/electronics/ipad-pro-12.9.jpg' },
  { name: 'Dell XPS 15 Laptop', description: '15.6-inch laptop with Intel i7, 16GB RAM, 512GB SSD, OLED display', price: 149990, category: 'Electronics', stock: 25, image: '/images/products/electronics/dell-xps-15.jpg' },
  { name: 'Canon EOS R6 Mark II', description: 'Full-frame mirrorless camera, 24MP, 4K video, Image Stabilization', price: 219990, category: 'Electronics', stock: 15, image: '/images/products/electronics/canon-eos-r6.jpg' },
  { name: 'Apple Watch Series 9', description: '45mm GPS + Cellular, Always-On Retina display, S9 SiP chip', price: 49900, category: 'Electronics', stock: 60, image: '/images/products/electronics/apple-watch-9.jpg' },
  { name: 'Sony PlayStation 5', description: 'PS5 Console with DualSense controller, 825GB SSD', price: 54990, category: 'Electronics', stock: 45, image: '/images/products/electronics/ps5.jpg' },
  // Fashion - 10 products
  { name: 'Men\'s Premium Cotton T-Shirt', description: '100% premium cotton, comfortable fit, available in multiple colors', price: 1299, category: 'Fashion', stock: 200, image: '/images/products/fashion/mens-tshirt.jpg' },
  { name: 'Women\'s Designer Silk Saree', description: 'Handwoven silk saree with intricate zari work, traditional design', price: 8999, category: 'Fashion', stock: 50, image: '/images/products/fashion/silk-saree.jpg' },
  { name: 'Leather Jacket for Men', description: 'Genuine leather jacket with quilted lining, multiple pockets', price: 12999, category: 'Fashion', stock: 80, image: '/images/products/fashion/leather-jacket.jpg' },
  { name: 'Women\'s High Heel Sandals', description: 'Designer high heel sandals with comfortable padding, elegant design', price: 3499, category: 'Fashion', stock: 120, image: '/images/products/fashion/heels-sandals.jpg' },
  { name: 'Men\'s Formal Suit', description: 'Premium wool blend suit, tailored fit, includes blazer and trousers', price: 15999, category: 'Fashion', stock: 60, image: '/images/products/fashion/mens-suit.jpg' },
  { name: 'Designer Handbag for Women', description: 'Leather handbag with multiple compartments, elegant design', price: 5999, category: 'Fashion', stock: 90, image: '/images/products/fashion/designer-handbag.jpg' },
  { name: 'Men\'s Sports Shoes', description: 'Running shoes with cushioned sole, breathable mesh upper', price: 4499, category: 'Fashion', stock: 150, image: '/images/products/fashion/sports-shoes.jpg' },
  { name: 'Women\'s Designer Kurti', description: 'Cotton kurti with embroidery work, comfortable and stylish', price: 1999, category: 'Fashion', stock: 180, image: '/images/products/fashion/designer-kurti.jpg' },
  { name: 'Men\'s Wristwatch', description: 'Stainless steel wristwatch with leather strap, water resistant', price: 7999, category: 'Fashion', stock: 100, image: '/images/products/fashion/mens-watch.jpg' },
  { name: 'Women\'s Pearl Necklace Set', description: 'Authentic pearl necklace with matching earrings, elegant design', price: 12999, category: 'Fashion', stock: 40, image: '/images/products/fashion/pearl-necklace.jpg' },
  // Home & Kitchen - 10 products
  { name: 'Non-Stick Cookware Set', description: '10-piece non-stick cookware set with glass lids, induction compatible', price: 4999, category: 'Home & Kitchen', stock: 100, image: '/images/products/home-kitchen/cookware-set.jpg' },
  { name: 'Memory Foam Mattress', description: 'King size memory foam mattress with cooling gel, orthopedic support', price: 24999, category: 'Home & Kitchen', stock: 50, image: '/images/products/home-kitchen/mattress.jpg' },
  { name: 'Robot Vacuum Cleaner', description: 'Smart robot vacuum with app control, auto-charging, HEPA filter', price: 19999, category: 'Home & Kitchen', stock: 40, image: '/images/products/home-kitchen/robot-vacuum.jpg' },
  { name: 'Air Fryer 5.5L', description: 'Digital air fryer with temperature control, non-stick basket', price: 5999, category: 'Home & Kitchen', stock: 80, image: '/images/products/home-kitchen/air-fryer.jpg' },
  { name: 'Coffee Maker Machine', description: 'Espresso coffee maker with milk frother, 15-bar pressure', price: 8999, category: 'Home & Kitchen', stock: 60, image: '/images/products/home-kitchen/coffee-maker.jpg' },
  { name: 'Dining Table Set', description: '6-seater wooden dining table with 6 chairs, modern design', price: 34999, category: 'Home & Kitchen', stock: 30, image: '/images/products/home-kitchen/dining-set.jpg' },
  { name: 'LED Ceiling Light', description: '36W LED ceiling light with remote control, dimmable, warm white', price: 2999, category: 'Home & Kitchen', stock: 120, image: '/images/products/home-kitchen/led-light.jpg' },
  { name: 'Water Purifier RO+UV', description: '7-stage RO+UV water purifier with TDS controller, 8L storage', price: 14999, category: 'Home & Kitchen', stock: 45, image: '/images/products/home-kitchen/water-purifier.jpg' },
  { name: 'Microwave Oven 32L', description: 'Convection microwave with grill, 10 power levels, auto cook menu', price: 12999, category: 'Home & Kitchen', stock: 70, image: '/images/products/home-kitchen/microwave.jpg' },
  { name: 'Washing Machine 8kg', description: 'Fully automatic front load washing machine, inverter technology', price: 32999, category: 'Home & Kitchen', stock: 35, image: '/images/products/home-kitchen/washing-machine.jpg' },
  // Books - 10 products
  { name: 'The Psychology of Money', description: 'Hardcover book by Morgan Housel about money, investing, and wealth', price: 499, category: 'Books', stock: 500, image: '/images/products/books/psychology-money.jpg' },
  { name: 'Atomic Habits', description: 'Paperback by James Clear - An Easy & Proven Way to Build Good Habits', price: 399, category: 'Books', stock: 600, image: '/images/products/books/atomic-habits.jpg' },
  { name: 'The 7 Habits of Highly Effective People', description: 'Classic self-help book by Stephen R. Covey', price: 599, category: 'Books', stock: 400, image: '/images/products/books/7-habits.jpg' },
  { name: 'Sapiens: A Brief History of Humankind', description: 'Hardcover by Yuval Noah Harari', price: 699, category: 'Books', stock: 350, image: '/images/products/books/sapiens.jpg' },
  { name: 'The Alchemist', description: 'Paperback by Paulo Coelho - A fable about following your dreams', price: 299, category: 'Books', stock: 800, image: '/images/products/books/alchemist.jpg' },
  { name: 'Rich Dad Poor Dad', description: 'Financial education book by Robert Kiyosaki', price: 449, category: 'Books', stock: 450, image: '/images/products/books/rich-dad.jpg' },
  { name: 'The Subtle Art of Not Giving a F*ck', description: 'Self-help book by Mark Manson', price: 399, category: 'Books', stock: 500, image: '/images/products/books/subtle-art.jpg' },
  { name: 'Ikigai: The Japanese Secret to a Long and Happy Life', description: 'Hardcover by Héctor García and Francesc Miralles', price: 499, category: 'Books', stock: 400, image: '/images/products/books/ikigai.jpg' },
  { name: 'The Power of Now', description: 'Spiritual guide by Eckhart Tolle', price: 549, category: 'Books', stock: 350, image: '/images/products/books/power-now.jpg' },
  { name: 'Think and Grow Rich', description: 'Classic success book by Napoleon Hill', price: 349, category: 'Books', stock: 500, image: '/images/products/books/think-grow-rich.jpg' },
  // Sports & Outdoors - 10 products
  { name: 'Yoga Mat Premium', description: 'Extra thick yoga mat with carrying strap, non-slip surface', price: 1999, category: 'Sports & Outdoors', stock: 200, image: '/images/products/sports/yoga-mat.jpg' },
  { name: 'Dumbbell Set 20kg', description: 'Adjustable dumbbell set with stand, rubber coated', price: 8999, category: 'Sports & Outdoors', stock: 80, image: '/images/products/sports/dumbbells.jpg' },
  { name: 'Cricket Bat English Willow', description: 'Premium English willow cricket bat, grade 1, with cover', price: 4999, category: 'Sports & Outdoors', stock: 60, image: '/images/products/sports/cricket-bat.jpg' },
  { name: 'Football/Soccer Ball', description: 'FIFA approved football, size 5, machine stitched', price: 1299, category: 'Sports & Outdoors', stock: 150, image: '/images/products/sports/football.jpg' },
  { name: 'Badminton Racket Set', description: 'Professional badminton racket with strings, includes shuttlecocks', price: 2999, category: 'Sports & Outdoors', stock: 100, image: '/images/products/sports/badminton-racket.jpg' },
  { name: 'Treadmill Electric', description: 'Motorized treadmill with LCD display, speed control, foldable', price: 34999, category: 'Sports & Outdoors', stock: 25, image: '/images/products/sports/treadmill.jpg' },
  { name: 'Cycling Helmet', description: 'Safety cycling helmet with ventilation, adjustable fit', price: 2499, category: 'Sports & Outdoors', stock: 120, image: '/images/products/sports/cycling-helmet.jpg' },
  { name: 'Tennis Racket', description: 'Professional tennis racket with strings, lightweight frame', price: 5999, category: 'Sports & Outdoors', stock: 70, image: '/images/products/sports/tennis-racket.jpg' },
  { name: 'Swimming Goggles', description: 'Anti-fog swimming goggles with UV protection, adjustable strap', price: 899, category: 'Sports & Outdoors', stock: 180, image: '/images/products/sports/swimming-goggles.jpg' },
  { name: 'Resistance Bands Set', description: '5-piece resistance bands set with handles, various resistance levels', price: 1499, category: 'Sports & Outdoors', stock: 200, image: '/images/products/sports/resistance-bands.jpg' },
  // Beauty & Personal Care - 10 products
  { name: 'Vitamin C Face Serum', description: 'Brightening face serum with vitamin C, hyaluronic acid, 30ml', price: 1299, category: 'Beauty & Personal Care', stock: 300, image: '/images/products/beauty/vitamin-c-serum.jpg' },
  { name: 'Anti-Aging Face Cream', description: 'Retinol face cream with SPF 30, reduces fine lines, 50ml', price: 1999, category: 'Beauty & Personal Care', stock: 250, image: '/images/products/beauty/anti-aging-cream.jpg' },
  { name: 'Hair Shampoo & Conditioner Set', description: 'Sulfate-free shampoo and conditioner set, 500ml each', price: 899, category: 'Beauty & Personal Care', stock: 400, image: '/images/products/beauty/shampoo-set.jpg' },
  { name: 'Electric Hair Trimmer', description: 'Cordless hair trimmer with multiple guards, waterproof', price: 2499, category: 'Beauty & Personal Care', stock: 150, image: '/images/products/beauty/hair-trimmer.jpg' },
  { name: 'Face Cleansing Brush', description: 'Sonic facial cleansing brush with multiple speed settings', price: 3499, category: 'Beauty & Personal Care', stock: 100, image: '/images/products/beauty/cleansing-brush.jpg' },
  { name: 'Lipstick Set - 6 Shades', description: 'Long-lasting matte lipstick set, 6 trendy shades, 3.5g each', price: 1499, category: 'Beauty & Personal Care', stock: 200, image: '/images/products/beauty/lipstick-set.jpg' },
  { name: 'Perfume for Men - 100ml', description: 'Premium men\'s perfume, long-lasting fragrance, elegant packaging', price: 2999, category: 'Beauty & Personal Care', stock: 180, image: '/images/products/beauty/mens-perfume.jpg' },
  { name: 'Sunscreen SPF 50+', description: 'Broad spectrum sunscreen, water resistant, 100ml', price: 699, category: 'Beauty & Personal Care', stock: 350, image: '/images/products/beauty/sunscreen.jpg' },
  { name: 'Hair Straightener', description: 'Ceramic hair straightener with temperature control, 1 inch plates', price: 1999, category: 'Beauty & Personal Care', stock: 120, image: '/images/products/beauty/hair-straightener.jpg' },
  { name: 'Face Mask Set - 10 Pieces', description: 'Sheet face masks with hyaluronic acid, 10 pieces', price: 999, category: 'Beauty & Personal Care', stock: 250, image: '/images/products/beauty/face-mask-set.jpg' },
  // Toys & Games - 10 products
  { name: 'LEGO Classic Creative Set', description: '790-piece LEGO classic set with building instructions', price: 2999, category: 'Toys & Games', stock: 150, image: '/images/products/toys/lego-classic.jpg' },
  { name: 'Remote Control Drone', description: 'HD camera drone with altitude hold, 2.4GHz remote control', price: 4999, category: 'Toys & Games', stock: 80, image: '/images/products/toys/drone.jpg' },
  { name: 'Board Game - Monopoly', description: 'Classic Monopoly board game, family edition', price: 1499, category: 'Toys & Games', stock: 200, image: '/images/products/toys/monopoly.jpg' },
  { name: 'Rubik\'s Cube 3x3', description: 'Original Rubik\'s cube, smooth turning mechanism', price: 499, category: 'Toys & Games', stock: 500, image: '/images/products/toys/rubiks-cube.jpg' },
  { name: 'Action Figure Set', description: 'Superhero action figure set with accessories, 6 pieces', price: 1999, category: 'Toys & Games', stock: 120, image: '/images/products/toys/action-figures.jpg' },
  { name: 'Puzzle Set - 1000 Pieces', description: 'Jigsaw puzzle 1000 pieces, scenic landscape design', price: 899, category: 'Toys & Games', stock: 180, image: '/images/products/toys/puzzle.jpg' },
  { name: 'RC Car - Remote Control', description: 'High-speed RC car with 2.4GHz remote, rechargeable battery', price: 2999, category: 'Toys & Games', stock: 100, image: '/images/products/toys/rc-car.jpg' },
  { name: 'Building Blocks Set', description: 'Colorful building blocks set, 200 pieces, educational toy', price: 1299, category: 'Toys & Games', stock: 250, image: '/images/products/toys/building-blocks.jpg' },
  { name: 'Chess Set Premium', description: 'Wooden chess set with board, premium finish, storage box', price: 2499, category: 'Toys & Games', stock: 90, image: '/images/products/toys/chess-set.jpg' },
  { name: 'Musical Keyboard for Kids', description: '37-key electronic keyboard with built-in songs, microphone', price: 3999, category: 'Toys & Games', stock: 60, image: '/images/products/toys/keyboard.jpg' },
  // Automotive - 10 products
  { name: 'Car Phone Mount', description: 'Magnetic car phone mount with 360° rotation, dashboard mount', price: 699, category: 'Automotive', stock: 300, image: '/images/products/automotive/phone-mount.jpg' },
  { name: 'Car Dash Cam', description: '1080p HD dash cam with night vision, loop recording, 32GB card', price: 4999, category: 'Automotive', stock: 100, image: '/images/products/automotive/dash-cam.jpg' },
  { name: 'Car Vacuum Cleaner', description: 'Portable car vacuum with HEPA filter, cordless, 12V adapter', price: 2999, category: 'Automotive', stock: 150, image: '/images/products/automotive/car-vacuum.jpg' },
  { name: 'Car Seat Covers', description: 'Premium car seat covers, universal fit, 4-piece set', price: 3999, category: 'Automotive', stock: 120, image: '/images/products/automotive/seat-covers.jpg' },
  { name: 'Car Air Freshener Set', description: 'Long-lasting car air freshener set, 6 different fragrances', price: 499, category: 'Automotive', stock: 400, image: '/images/products/automotive/air-freshener.jpg' },
  { name: 'Tire Pressure Gauge', description: 'Digital tire pressure gauge with LCD display, accurate reading', price: 899, category: 'Automotive', stock: 200, image: '/images/products/automotive/tire-gauge.jpg' },
  { name: 'Car Jump Starter', description: 'Portable car jump starter with power bank, 12000mAh battery', price: 5999, category: 'Automotive', stock: 80, image: '/images/products/automotive/jump-starter.jpg' },
  { name: 'Car Floor Mats', description: 'Premium car floor mats, custom fit, 4-piece set, all weather', price: 2499, category: 'Automotive', stock: 180, image: '/images/products/automotive/floor-mats.jpg' },
  { name: 'Car Charger Adapter', description: 'Dual USB car charger with fast charging, 2.4A output', price: 599, category: 'Automotive', stock: 350, image: '/images/products/automotive/car-charger.jpg' },
  { name: 'Car Sunshade', description: 'Foldable car sunshade, universal fit, UV protection', price: 799, category: 'Automotive', stock: 250, image: '/images/products/automotive/sunshade.jpg' },
  // Health & Wellness - 10 products
  { name: 'Digital Blood Pressure Monitor', description: 'Automatic BP monitor with large display, memory function', price: 2499, category: 'Health & Wellness', stock: 100, image: '/images/products/health/bp-monitor.jpg' },
  { name: 'Weighing Scale Digital', description: 'Smart weighing scale with BMI calculation, Bluetooth connectivity', price: 1999, category: 'Health & Wellness', stock: 150, image: '/images/products/health/weighing-scale.jpg' },
  { name: 'Protein Powder - 1kg', description: 'Whey protein powder, chocolate flavor, 1kg pack', price: 2999, category: 'Health & Wellness', stock: 200, image: '/images/products/health/protein-powder.jpg' },
  { name: 'Multivitamin Tablets', description: 'Daily multivitamin tablets, 60 tablets, complete nutrition', price: 899, category: 'Health & Wellness', stock: 400, image: '/images/products/health/multivitamin.jpg' },
  { name: 'Massage Gun', description: 'Electric massage gun with 6 speed levels, 4 massage heads', price: 4999, category: 'Health & Wellness', stock: 80, image: '/images/products/health/massage-gun.jpg' },
  { name: 'Yoga Block Set', description: 'EVA foam yoga blocks set, 2 blocks, supportive and durable', price: 699, category: 'Health & Wellness', stock: 300, image: '/images/products/health/yoga-blocks.jpg' },
  { name: 'Resistance Loop Bands', description: '5-piece resistance loop bands set, various resistance levels', price: 599, category: 'Health & Wellness', stock: 350, image: '/images/products/health/resistance-loops.jpg' },
  { name: 'Foam Roller', description: 'High-density foam roller for muscle recovery, 12 inches', price: 1299, category: 'Health & Wellness', stock: 200, image: '/images/products/health/foam-roller.jpg' },
  { name: 'Digital Thermometer', description: 'Fast reading digital thermometer, beep alert, waterproof', price: 399, category: 'Health & Wellness', stock: 500, image: '/images/products/health/thermometer.jpg' },
  { name: 'First Aid Kit', description: 'Comprehensive first aid kit with 100+ items, travel case', price: 1499, category: 'Health & Wellness', stock: 120, image: '/images/products/health/first-aid-kit.jpg' },
  // Groceries - 10 products
  { name: 'Organic Basmati Rice - 5kg', description: 'Premium organic basmati rice, long grain, 5kg pack', price: 899, category: 'Groceries', stock: 500, image: '/images/products/groceries/basmati-rice.jpg' },
  { name: 'Extra Virgin Olive Oil - 1L', description: 'Cold-pressed extra virgin olive oil, 1 liter bottle', price: 1299, category: 'Groceries', stock: 300, image: '/images/products/groceries/olive-oil.jpg' },
  { name: 'Organic Honey - 500g', description: 'Pure organic honey, raw and unfiltered, 500g jar', price: 599, category: 'Groceries', stock: 400, image: '/images/products/groceries/honey.jpg' },
  { name: 'Whole Wheat Flour - 5kg', description: 'Premium whole wheat flour, stone ground, 5kg pack', price: 349, category: 'Groceries', stock: 600, image: '/images/products/groceries/wheat-flour.jpg' },
  { name: 'Green Tea - 100 Tea Bags', description: 'Premium green tea, 100 tea bags, antioxidant rich', price: 499, category: 'Groceries', stock: 450, image: '/images/products/groceries/green-tea.jpg' },
  { name: 'Almonds - 500g', description: 'Premium California almonds, raw and unsalted, 500g pack', price: 899, category: 'Groceries', stock: 350, image: '/images/products/groceries/almonds.jpg' },
  { name: 'Organic Quinoa - 1kg', description: 'Organic quinoa, high protein, 1kg pack', price: 799, category: 'Groceries', stock: 250, image: '/images/products/groceries/quinoa.jpg' },
  { name: 'Dark Chocolate - 200g', description: 'Premium dark chocolate, 70% cocoa, 200g bar', price: 399, category: 'Groceries', stock: 500, image: '/images/products/groceries/dark-chocolate.jpg' },
  { name: 'Organic Turmeric Powder - 200g', description: 'Pure organic turmeric powder, 200g pack', price: 199, category: 'Groceries', stock: 600, image: '/images/products/groceries/turmeric.jpg' },
  { name: 'Coconut Oil - 1L', description: 'Cold-pressed virgin coconut oil, 1 liter bottle', price: 599, category: 'Groceries', stock: 400, image: '/images/products/groceries/coconut-oil.jpg' },
];

const mongoUri = process.env.MONGODB_URI || 'mongodb://ecommerce_user:ecommerce_pass@localhost:27017/ecommerce_catalog?authSource=admin';

mongoose.connect(mongoUri).then(async () => {
  console.log('✅ Connected to MongoDB');
  const Product = mongoose.model('Product', ProductSchema);
  
  // Clear existing
  await Product.deleteMany({});
  console.log('🗑️  Cleared existing products');
  
  // Insert products
  const result = await Product.insertMany(products);
  console.log(`✅ Successfully seeded ${result.length} products!`);
  
  // Show category breakdown
  const categories = {};
  products.forEach(p => {
    categories[p.category] = (categories[p.category] || 0) + 1;
  });
  
  console.log('\n📊 Products by category:');
  Object.entries(categories).forEach(([cat, count]) => {
    console.log(`   ${cat}: ${count} products`);
  });
  
  console.log('\n📁 Image paths: frontend/public/images/products/');
  await mongoose.disconnect();
  process.exit(0);
}).catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});

