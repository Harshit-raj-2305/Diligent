import request from "supertest";
import bcrypt from "bcryptjs";
import app from "../src/index";
import { User } from "../src/models";
import { connectTestDb, clearTestDb, disconnectTestDb } from "./utils/testDb";

beforeAll(async () => {
  await connectTestDb();
});

afterEach(async () => {
  await clearTestDb();
});

afterAll(async () => {
  await disconnectTestDb();
});

describe("Auth routes", () => {
  it("registers a user", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "testuser@example.com",
      password: "Secret123!"
    });
    expect(res.status).toBe(201);
    expect(res.body.user.email).toBe("testuser@example.com");
  });

  it("rejects duplicate email", async () => {
    await User.create({
      name: "Existing",
      email: "dupe@example.com",
      passwordHash: await bcrypt.hash("Secret123!", 10)
    });
    const res = await request(app).post("/api/auth/register").send({
      name: "Another",
      email: "dupe@example.com",
      password: "Secret123!"
    });
    expect(res.status).toBe(400);
  });

  it("logs in a user", async () => {
    await User.create({
      name: "Login User",
      email: "login@example.com",
      passwordHash: await bcrypt.hash("Secret123!", 10)
    });
    const res = await request(app).post("/api/auth/login").send({
      email: "login@example.com",
      password: "Secret123!"
    });
    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeDefined();
    expect(res.body.refreshToken).toBeDefined();
  });

  it("fails login with bad password", async () => {
    await User.create({
      name: "Login User",
      email: "login@example.com",
      passwordHash: await bcrypt.hash("Secret123!", 10)
    });
    const res = await request(app).post("/api/auth/login").send({
      email: "login@example.com",
      password: "WrongPass1!"
    });
    expect(res.status).toBe(401);
  });
});



