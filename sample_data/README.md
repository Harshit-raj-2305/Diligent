# Sample Data for MongoDB Manual Insertion

This directory contains sample data for Categories and Products that match your MongoDB models.

## Files

- `categories.json` - Category documents
- `products.json` - Product documents (with placeholder category IDs)

## How to Insert Data Manually in MongoDB

### Option 1: Using MongoDB Atlas Web Interface

1. **Insert Categories First:**
   - Log into MongoDB Atlas
   - Navigate to your cluster → Browse Collections
   - Select the `categories` collection (or create it if it doesn't exist)
   - Click "Insert Document"
   - Copy each category from `categories.json` and paste as JSON
   - Click "Insert"
   - **Note down the `_id` of each category** (you'll need these for products)

2. **Insert Products:**
   - Go to the `products` collection
   - For each product in `products.json`:
     - Replace `CATEGORY_ID_CHAIRS` with the actual `_id` from the "Chairs" category
     - Replace `CATEGORY_ID_TABLES` with the actual `_id` from the "Tables" category
     - Replace `CATEGORY_ID_LIGHTING` with the actual `_id` from the "Lighting" category
     - Replace `CATEGORY_ID_SOFAS` with the actual `_id` from the "Sofas" category
     - Replace `CATEGORY_ID_STORAGE` with the actual `_id` from the "Storage" category
     - Replace `CATEGORY_ID_DESKS` with the actual `_id` from the "Desks" category
   - Insert each product document

### Option 2: Using MongoDB Compass

1. **Connect to your MongoDB Atlas cluster** using the connection string
2. **Insert Categories:**
   - Open the `categories` collection
   - Click "Insert Document"
   - Paste each category JSON
   - Click "Insert"
   - Copy the `_id` values

3. **Insert Products:**
   - Open the `products` collection
   - Replace category placeholders with actual ObjectIds
   - Insert each product

### Option 3: Using MongoDB Shell (mongosh)

1. **Connect to your cluster:**
   ```bash
   mongosh "mongodb+srv://harshitrockstar2000_db_user:tDTEZhbFuDyJHf9i@diligentcluster.lq9c2xg.mongodb.net/diligent"
   ```

2. **Insert Categories:**
   ```javascript
   db.categories.insertMany([
     { name: "Chairs", slug: "chairs" },
     { name: "Tables", slug: "tables" },
     { name: "Lighting", slug: "lighting" },
     { name: "Sofas", slug: "sofas" },
     { name: "Storage", slug: "storage" },
     { name: "Desks", slug: "desks" }
   ])
   ```

3. **Get Category IDs:**
   ```javascript
   db.categories.find({}, { _id: 1, name: 1, slug: 1 })
   ```

4. **Insert Products** (replace `CATEGORY_ID_*` with actual ObjectIds):
   ```javascript
   // Example - replace ObjectId values with actual IDs from step 3
   db.products.insertMany([
     {
       title: "Ergonomic Office Chair",
       description: "Premium ergonomic office chair with lumbar support...",
       price: 249.99,
       images: ["https://picsum.photos/seed/ergonomic-chair-1/600/400"],
       category: ObjectId("..."), // Replace with actual Chairs category ID
       stock: 45,
       rating: 4.6
     },
     // ... more products
   ])
   ```

### Option 4: Using TypeScript Script (Recommended)

The easiest automated way is to use the provided TypeScript script:

```bash
tsx sample_data/insert-sample-data.ts
```

Or from the sample_data directory:
```bash
cd sample_data
tsx insert-sample-data.ts
```

**Note:** Make sure `tsx` is installed. If not, install it:
```bash
npm install -g tsx
```
Or use the project's tsx (since it's already installed):
```bash
npx tsx sample_data/insert-sample-data.ts
```

This script will:
- Connect to your MongoDB database using the connection string from `apps/server/.env`
- Clear existing categories and products (optional - you can comment this out)
- Insert all 6 categories
- Insert all 24 products with correct category references
- Display a summary of inserted data

### Option 5: Using the Existing Seed Script

You can also use the existing seed script, but it only creates 3 products:

```bash
npm run seed
```

This will automatically:
- Create categories (Chairs, Tables, Lighting)
- Create 3 sample products
- Create an admin user

## Category ID Mapping

After inserting categories, you'll need to map:
- `CATEGORY_ID_CHAIRS` → ObjectId of "Chairs" category
- `CATEGORY_ID_TABLES` → ObjectId of "Tables" category
- `CATEGORY_ID_LIGHTING` → ObjectId of "Lighting" category
- `CATEGORY_ID_SOFAS` → ObjectId of "Sofas" category
- `CATEGORY_ID_STORAGE` → ObjectId of "Storage" category
- `CATEGORY_ID_DESKS` → ObjectId of "Desks" category

## Product Count

- **Total Products:** 24
- **Chairs:** 5 products
- **Tables:** 5 products
- **Lighting:** 5 products
- **Sofas:** 3 products
- **Storage:** 4 products
- **Desks:** 3 products

## Notes

- All prices are in USD
- Ratings are on a scale of 0-5
- Stock quantities are realistic inventory numbers
- Images use placeholder URLs from picsum.photos (you can replace these with actual product images)
- The `createdAt` field will be automatically set by MongoDB when inserting

## Quick Insert Script

If you want to create a script to insert all data programmatically, you can modify the `seed.ts` file or create a new script that:
1. Inserts all categories
2. Gets the category IDs
3. Inserts all products with the correct category references

