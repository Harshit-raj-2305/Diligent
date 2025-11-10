# MongoDB Atlas Setup Guide

## Step 1: Create a MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up for a free account (M0 Free Tier)

## Step 2: Create a Cluster
1. After signing in, click "Build a Database"
2. Choose the **FREE** (M0) tier
3. Select a cloud provider and region (choose the closest to you)
4. Give your cluster a name (e.g., "DiligentCluster")
5. Click "Create Cluster"

## Step 3: Create a Database User
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter a username and password (save these!)
5. Set user privileges to "Atlas admin" or "Read and write to any database"
6. Click "Add User"

## Step 4: Configure Network Access
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (or add your IP address)
4. Click "Confirm"

## Step 5: Get Your Connection String
1. Go to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (it looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)
5. Replace `<username>` and `<password>` with your database user credentials
6. Add the database name: Replace `?retryWrites=true&w=majority` with `/diligent?retryWrites=true&w=majority`

## Step 6: Update Your .env File
1. Open `apps/server/.env`
2. Replace the `MONGO_URI` value with your Atlas connection string
3. Example:
   ```
   MONGO_URI=mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/diligent?retryWrites=true&w=majority
   ```

## Step 7: Run the App
```bash
npm run dev
```

## Step 8: Seed the Database (Optional)
After the app is running, you can seed the database with sample data:
```bash
npm run seed
```

This will create:
- Admin user: admin@example.com / Admin123!
- Sample products (chairs, tables, lighting)
- Categories

---

**Note:** Make sure to keep your MongoDB Atlas credentials secure and never commit them to version control!

