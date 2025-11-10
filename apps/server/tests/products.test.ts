import request from "supertest";
import app from "../src/index";
import { Category, Product, User } from "../src/models";
import { signAccessToken } from "../src/utils/jwt";
import { connectTestDb, clearTestDb, disconnectTestDb } from "./utils/testDb";

let adminToken: string;
let categoryId: string;

beforeAll(async () => {
  await connectTestDb();
});

beforeEach(async () => {
  await clearTestDb();
  const cat = await Category.create({ name: "Chairs", slug: "chairs" });
  categoryId = cat.id;
  const admin = await User.create({
    name: "Admin",
    email: "admin@example.com",
    passwordHash: "x",
    role: "admin"
  });
  adminToken = signAccessToken({ id: admin.id, role: "admin" });
});

afterAll(async () => {
  await disconnectTestDb();
});

describe("Products routes", () => {
  it("lists products (empty)", async () => {
    const res = await request(app).get("/api/products");
    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(0);
  });

  it("creates product (admin)", async () => {
    const res = await request(app)
      .post("/api/products")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        title: "Modern Chair",
        description: "Ergonomic chair",
        price: 100,
        images: [],
        category: categoryId,
        stock: 5
      });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Modern Chair");
  });

  it("prevents create without auth", async () => {
    const res = await request(app).post("/api/products").send({
      title: "Modern Chair",
      description: "Ergonomic chair",
      price: 100,
      images: [],
      category: categoryId,
      stock: 5
    });
    expect(res.status).toBe(401);
  });

  it("filters by category", async () => {
    await Product.insertMany([
      { title: "Chair 1", description: "A chair", price: 50, images: [], category: categoryId, stock: 1 },
      { title: "Lamp", description: "Not a chair", price: 70, images: [], category: categoryId, stock: 1 }
    ]);
    const res = await request(app).get(`/api/products?category=${categoryId}`);
    expect(res.status).toBe(200);
    expect(res.body.items.length).toBeGreaterThanOrEqual(1);
  });
});



