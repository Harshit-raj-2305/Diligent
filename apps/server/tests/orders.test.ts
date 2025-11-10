import request from "supertest";
import app from "../src/index";
import { Category, Product, User } from "../src/models";
import { signAccessToken } from "../src/utils/jwt";
import { connectTestDb, clearTestDb, disconnectTestDb } from "./utils/testDb";
import bcrypt from "bcryptjs";

let userToken: string;
let adminToken: string;
let productId: string;

beforeAll(async () => {
  await connectTestDb();
});

beforeEach(async () => {
  await clearTestDb();
  const category = await Category.create({ name: "Chairs", slug: "chairs" });
  const product = await Product.create({
    title: "Modern Chair",
    description: "Ergonomic chair",
    price: 100,
    images: [],
    category: category.id,
    stock: 5
  });
  productId = product.id;
  const user = await User.create({
    name: "Buyer",
    email: "buyer@example.com",
    passwordHash: await bcrypt.hash("Secret123!", 10),
    role: "user"
  });
  const admin = await User.create({
    name: "Admin",
    email: "admin@example.com",
    passwordHash: "x",
    role: "admin"
  });
  userToken = signAccessToken({ id: user.id, role: user.role });
  adminToken = signAccessToken({ id: admin.id, role: admin.role });
});

afterAll(async () => {
  await disconnectTestDb();
});

describe("Orders routes", () => {
  it("requires auth to create order", async () => {
    const res = await request(app).post("/api/orders").send({
      items: [{ productId, qty: 1, price: 100 }],
      shippingAddress: "123 Main St"
    });
    expect(res.status).toBe(401);
  });

  it("creates order and reduces stock", async () => {
    const res = await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${userToken}`)
      .send({
        items: [{ productId, qty: 2, price: 100 }],
        shippingAddress: "123 Main St"
      });
    expect(res.status).toBe(201);
    const updatedProd = await Product.findById(productId);
    expect(updatedProd?.stock).toBe(3);
  });

  it("allows admin to view all orders", async () => {
    await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${userToken}`)
      .send({
        items: [{ productId, qty: 1, price: 100 }],
        shippingAddress: "123 Main St"
      });
    const res = await request(app)
      .get("/api/orders")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });
});


