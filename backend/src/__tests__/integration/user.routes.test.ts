import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../../app";
import { User } from "../../models/user.model";

describe("User Routes - Integration", () => {
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    // Créer une base Mongo temporaire
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();

    // Connecte Mongoose à cette base temporaire
    await mongoose.connect(uri);
  });

  afterAll(async () => {
    // Déconnexion et arrêt du serveur Mongo temporaire
    await mongoose.connection.close();
    await mongoServer.stop();
  });

  beforeEach(async () => {
    // Vide la collection User (base en mémoire donc sans risque)
    await User.deleteMany({});
  });

  it("GET /users doit retourner 200 et un tableau vide si pas d'utilisateurs", async () => {
    const res = await request(app).get("/api/users");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(0);
  });

  it("GET /users doit retourner tous les utilisateurs existants", async () => {
    await User.create([
      { name: "Alice", email: "alice@test.com", password: "pass123" },
      { name: "Bob", email: "bob@test.com", password: "pass123" },
    ]);

    const res = await request(app).get("/api/users");
    expect(res.statusCode).toBe(200);
    const names = res.body.map((user: any) => user.name);
    expect(names).toContain("Alice");
    expect(names).toContain("Bob");
    expect(res.body.length).toBe(2);
  });

  it("GET /user/:id doit retourner un utilisateur en fonction de son ID", async () => {
    const user = await User.create({
      name: "Alice",
      email: "alice@test.com",
      password: "pass123",
    });

    const res = await request(app).get(`/api/users/${user._id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("Alice");
    expect(res.body.email).toBe("alice@test.com");
  });

  it("PUT /user/:id doit modifier une information d'un utilisateur en fonction de son ID", async () => {
    const user = await User.create({
      name: "Bob",
      email: "bob@test.com",
      password: "pass123",
    });

    const updatedUserData = {
      name: "Bob Updated",
      email: "bob.updated@test.com",
    };

    const res = await request(app)
      .put(`/api/users/${user._id}`)
      .send(updatedUserData);

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("Bob Updated");
    expect(res.body.email).toBe("bob.updated@test.com");
  });
});
