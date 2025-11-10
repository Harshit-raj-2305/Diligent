// MongoDB Insert Script
// Run this in MongoDB Shell (mongosh) after connecting to your database
// Or use: mongosh "your-connection-string" < insert_script.js

// Step 1: Insert Categories
const categories = db.categories.insertMany([
  { name: "Chairs", slug: "chairs" },
  { name: "Tables", slug: "tables" },
  { name: "Lighting", slug: "lighting" },
  { name: "Sofas", slug: "sofas" },
  { name: "Storage", slug: "storage" },
  { name: "Desks", slug: "desks" }
]);

print("Categories inserted:", categories.insertedIds.length);

// Step 2: Get Category IDs
const categoryMap = {};
db.categories.find({}).forEach(cat => {
  categoryMap[cat.slug] = cat._id;
});

print("Category IDs:", JSON.stringify(categoryMap, null, 2));

// Step 3: Insert Products with Category IDs
const products = db.products.insertMany([
  {
    title: "Ergonomic Office Chair",
    description: "Premium ergonomic office chair with lumbar support, adjustable height, and 360-degree swivel. Perfect for long work sessions. Features breathable mesh back and comfortable padding.",
    price: 249.99,
    images: [
      "https://picsum.photos/seed/ergonomic-chair-1/600/400",
      "https://picsum.photos/seed/ergonomic-chair-2/600/400"
    ],
    category: categoryMap.chairs,
    stock: 45,
    rating: 4.6
  },
  {
    title: "Modern Accent Chair",
    description: "Stylish modern accent chair with sleek design. Upholstered in premium fabric with comfortable cushioning. Perfect for living rooms, bedrooms, or office spaces.",
    price: 189.99,
    images: ["https://picsum.photos/seed/accent-chair/600/400"],
    category: categoryMap.chairs,
    stock: 32,
    rating: 4.4
  },
  {
    title: "Dining Room Chair Set",
    description: "Set of 4 elegant dining room chairs with comfortable padding and sturdy construction. Modern design that complements any dining room decor.",
    price: 299.99,
    images: ["https://picsum.photos/seed/dining-chairs/600/400"],
    category: categoryMap.chairs,
    stock: 15,
    rating: 4.5
  },
  {
    title: "Recliner Chair",
    description: "Comfortable recliner chair with padded armrests and footrest. Perfect for relaxing after a long day. Available in multiple colors.",
    price: 399.99,
    images: ["https://picsum.photos/seed/recliner/600/400"],
    category: categoryMap.chairs,
    stock: 8,
    rating: 4.7
  },
  {
    title: "Bar Stool Set",
    description: "Set of 2 modern bar stools with adjustable height. Perfect for kitchen islands or home bars. Features comfortable padding and sturdy base.",
    price: 179.99,
    images: ["https://picsum.photos/seed/bar-stools/600/400"],
    category: categoryMap.chairs,
    stock: 25,
    rating: 4.3
  },
  {
    title: "Oak Dining Table",
    description: "Solid oak dining table with elegant finish. Seats 6-8 people comfortably. Classic design that never goes out of style. Includes matching chairs available separately.",
    price: 899.99,
    images: [
      "https://picsum.photos/seed/oak-table-1/600/400",
      "https://picsum.photos/seed/oak-table-2/600/400"
    ],
    category: categoryMap.tables,
    stock: 12,
    rating: 4.8
  },
  {
    title: "Coffee Table",
    description: "Modern coffee table with glass top and metal legs. Sleek design perfect for contemporary living rooms. Provides ample surface area for drinks, books, and decor.",
    price: 199.99,
    images: ["https://picsum.photos/seed/coffee-table/600/400"],
    category: categoryMap.tables,
    stock: 28,
    rating: 4.5
  },
  {
    title: "Wooden Side Table",
    description: "Compact wooden side table perfect for next to sofas or beds. Features a drawer for storage and open shelf below. Natural wood finish.",
    price: 129.99,
    images: ["https://picsum.photos/seed/side-table/600/400"],
    category: categoryMap.tables,
    stock: 40,
    rating: 4.4
  },
  {
    title: "Extendable Dining Table",
    description: "Versatile extendable dining table that can seat 4-8 people. Perfect for small spaces that occasionally need extra seating. Smooth extension mechanism.",
    price: 649.99,
    images: ["https://picsum.photos/seed/extendable-table/600/400"],
    category: categoryMap.tables,
    stock: 10,
    rating: 4.6
  },
  {
    title: "Console Table",
    description: "Elegant console table perfect for entryways or behind sofas. Features two drawers and open shelf. Beautiful wood finish with metal accents.",
    price: 349.99,
    images: ["https://picsum.photos/seed/console-table/600/400"],
    category: categoryMap.tables,
    stock: 18,
    rating: 4.5
  },
  {
    title: "LED Desk Lamp",
    description: "Adjustable LED desk lamp with multiple brightness levels and color temperatures. USB charging port included. Perfect for home offices and study spaces.",
    price: 59.99,
    images: [
      "https://picsum.photos/seed/led-lamp-1/600/400",
      "https://picsum.photos/seed/led-lamp-2/600/400"
    ],
    category: categoryMap.lighting,
    stock: 75,
    rating: 4.7
  },
  {
    title: "Floor Lamp",
    description: "Modern floor lamp with adjustable height and dimmable LED bulb. Arc design perfect for reading corners or next to sofas. Includes remote control.",
    price: 129.99,
    images: ["https://picsum.photos/seed/floor-lamp/600/400"],
    category: categoryMap.lighting,
    stock: 35,
    rating: 4.6
  },
  {
    title: "Pendant Light",
    description: "Industrial-style pendant light perfect for kitchen islands or dining areas. Adjustable cord length. Compatible with LED bulbs up to 60W.",
    price: 89.99,
    images: ["https://picsum.photos/seed/pendant-light/600/400"],
    category: categoryMap.lighting,
    stock: 50,
    rating: 4.5
  },
  {
    title: "Table Lamp Set",
    description: "Set of 2 matching table lamps with fabric shades. Perfect for bedside tables or console tables. Includes energy-efficient LED bulbs.",
    price: 79.99,
    images: ["https://picsum.photos/seed/table-lamps/600/400"],
    category: categoryMap.lighting,
    stock: 42,
    rating: 4.4
  },
  {
    title: "String Lights",
    description: "Decorative string lights with 50 warm white LED bulbs. Perfect for outdoor patios, bedrooms, or living spaces. Waterproof design for outdoor use.",
    price: 24.99,
    images: ["https://picsum.photos/seed/string-lights/600/400"],
    category: categoryMap.lighting,
    stock: 100,
    rating: 4.3
  },
  {
    title: "3-Seater Sofa",
    description: "Comfortable 3-seater sofa with soft cushions and elegant design. Perfect for family rooms. Available in multiple fabric colors. Durable frame construction.",
    price: 899.99,
    images: [
      "https://picsum.photos/seed/sofa-3seat-1/600/400",
      "https://picsum.photos/seed/sofa-3seat-2/600/400"
    ],
    category: categoryMap.sofas,
    stock: 6,
    rating: 4.7
  },
  {
    title: "L-Shaped Sectional Sofa",
    description: "Spacious L-shaped sectional sofa perfect for large living rooms. Features chaise lounge and multiple cushions. Modern design with premium fabric.",
    price: 1499.99,
    images: ["https://picsum.photos/seed/sectional-sofa/600/400"],
    category: categoryMap.sofas,
    stock: 4,
    rating: 4.8
  },
  {
    title: "Loveseat",
    description: "Compact 2-seater loveseat perfect for smaller spaces. Comfortable padding and elegant design. Great for apartments or cozy corners.",
    price: 499.99,
    images: ["https://picsum.photos/seed/loveseat/600/400"],
    category: categoryMap.sofas,
    stock: 12,
    rating: 4.5
  },
  {
    title: "Bookshelf",
    description: "5-tier wooden bookshelf with adjustable shelves. Perfect for home offices, living rooms, or bedrooms. Ample storage space for books and decor.",
    price: 179.99,
    images: ["https://picsum.photos/seed/bookshelf/600/400"],
    category: categoryMap.storage,
    stock: 30,
    rating: 4.6
  },
  {
    title: "Storage Cabinet",
    description: "Modern storage cabinet with 4 drawers and 2 doors. Perfect for organizing living spaces. Smooth-gliding drawers and elegant finish.",
    price: 399.99,
    images: ["https://picsum.photos/seed/storage-cabinet/600/400"],
    category: categoryMap.storage,
    stock: 15,
    rating: 4.5
  },
  {
    title: "TV Stand",
    description: "Modern TV stand with cable management and storage compartments. Fits TVs up to 65 inches. Includes shelves for media devices and gaming consoles.",
    price: 249.99,
    images: ["https://picsum.photos/seed/tv-stand/600/400"],
    category: categoryMap.storage,
    stock: 22,
    rating: 4.4
  },
  {
    title: "Wardrobe",
    description: "Spacious wardrobe with hanging space and shelves. Perfect for bedrooms. Features sliding doors and multiple compartments for organized storage.",
    price: 599.99,
    images: ["https://picsum.photos/seed/wardrobe/600/400"],
    category: categoryMap.storage,
    stock: 8,
    rating: 4.7
  },
  {
    title: "Writing Desk",
    description: "Classic writing desk with drawer and compact design. Perfect for home offices or study spaces. Elegant wood finish and sturdy construction.",
    price: 299.99,
    images: ["https://picsum.photos/seed/writing-desk/600/400"],
    category: categoryMap.desks,
    stock: 20,
    rating: 4.5
  },
  {
    title: "Standing Desk",
    description: "Adjustable height standing desk with electric motor. Perfect for ergonomic workspace setup. Spacious surface area and smooth height adjustment.",
    price: 799.99,
    images: [
      "https://picsum.photos/seed/standing-desk-1/600/400",
      "https://picsum.photos/seed/standing-desk-2/600/400"
    ],
    category: categoryMap.desks,
    stock: 10,
    rating: 4.8
  },
  {
    title: "Computer Desk",
    description: "Modern computer desk with keyboard tray and cable management. Perfect for home offices. Includes drawer and open shelf for storage.",
    price: 199.99,
    images: ["https://picsum.photos/seed/computer-desk/600/400"],
    category: categoryMap.desks,
    stock: 35,
    rating: 4.4
  }
]);

print("Products inserted:", products.insertedIds.length);
print("Total products in database:", db.products.countDocuments());

