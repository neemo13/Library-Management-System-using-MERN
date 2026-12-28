const { before, after, beforeEach, test } = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const request = require("supertest");
const { MongoMemoryServer } = require("mongodb-memory-server");

process.env.JWT_SECRET = "test-secret-that-is-at-least-32-characters-long";
process.env.CLIENT_ORIGINS = "http://localhost:5173";

const app = require("../app");
const User = require("../models/User");
const Book = require("../models/Book");
let mongoServer;
let token;

before(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

after(async () => {
  await mongoose.disconnect();
  if (mongoServer) await mongoServer.stop();
});

beforeEach(async () => {
  await Promise.all([User.deleteMany({}), Book.deleteMany({})]);
  // The production schema's unique email index is also exercised in the test database.
  await User.init();
  await request(app).post("/api/auth/register").send({
    name: "Test User", email: "test@example.com", password: "password123",
  }).expect(201);
  const login = await request(app).post("/api/auth/login").send({
    email: "TEST@example.com", password: "password123",
  }).expect(200);
  token = login.body.token;
});

test("registration rejects malformed input and duplicate email", async () => {
  await request(app).post("/api/auth/register").send({ name: {}, email: "a@b.com", password: "123456" }).expect(400);
  await request(app).post("/api/auth/register").send({ name: "Other", email: "test@example.com", password: "password123" }).expect(409);
});

test("login rejects invalid credentials and malformed input", async () => {
  await request(app).post("/api/auth/login").send({ email: {}, password: "x" }).expect(400);
  await request(app).post("/api/auth/login").send({ email: "test@example.com", password: "wrongpass" }).expect(401);
});

test("book routes require a valid bearer token", async () => {
  await request(app).get("/api/books").expect(401);
  await request(app).get("/api/books").set("Authorization", "Bearer invalid").expect(401);
});

test("authenticated user can create, read, partially update and delete a book", async () => {
  const created = await request(app).post("/api/books").set("Authorization", `Bearer ${token}`)
    .send({ title: "Dune", author: "Frank Herbert", publishedYear: 1965, price: 20 }).expect(201);
  const id = created.body._id;
  assert.equal(created.body.title, "Dune");

  const list = await request(app).get("/api/books").set("Authorization", `Bearer ${token}`).expect(200);
  assert.equal(list.body.length, 1);

  const updated = await request(app).put(`/api/books/${id}`).set("Authorization", `Bearer ${token}`)
    .send({ price: 25 }).expect(200);
  assert.equal(updated.body.title, "Dune");
  assert.equal(updated.body.price, 25);

  await request(app).delete(`/api/books/${id}`).set("Authorization", `Bearer ${token}`).expect(200);
  await request(app).get("/api/books").set("Authorization", `Bearer ${token}`).expect(200).then((response) => assert.equal(response.body.length, 0));
});

test("book endpoints return useful client errors for invalid IDs and data", async () => {
  await request(app).put("/api/books/not-an-object-id").set("Authorization", `Bearer ${token}`).send({ price: 2 }).expect(400);
  await request(app).delete("/api/books/not-an-object-id").set("Authorization", `Bearer ${token}`).expect(400);
  await request(app).post("/api/books").set("Authorization", `Bearer ${token}`)
    .send({ title: " ", author: "Author", price: -1 }).expect(400);
  await request(app).put(`/api/books/${new mongoose.Types.ObjectId()}`).set("Authorization", `Bearer ${token}`)
    .send({}).expect(400);
});
