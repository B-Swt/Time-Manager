import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import request from "supertest";
import app from "../../app";
import { User } from "../../models/user.model";

// Nos test utilisateurs, la base de donnée réelle n'est pas touché, ne pas l'utiliser ici.

describe("User Routes - CRUD - Integration", () => {
  let mongoServer: MongoMemoryServer;

  // Créer une base Mongo temporaire et se connecter (avant les tests)
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
  });

  // Déconnexion et arrêt du serveur Mongo temporaire (après les tests)
  afterAll(async () => {
    await mongoose.connection.close();
    await mongoServer.stop();
  });

  // Vide la collection User (base en mémoire donc sans risque)
  beforeEach(async () => {
    await User.deleteMany({});
  });

  // Create [C]RUD
  it("POST /users doit créer un nouvel utiliateur et le retourner", async () => {
    const data = {
      firstName: "Alice",
      lastName: "New",
      email: "alice.new@test.com",
      password: "pass123",
      phoneNumber: "0123456789",
    };

    const res = await request(app).post("/api/users").send(data);
    expect(res.statusCode).toBe(200);
    expect(res.body.firstName).toBe("Alice");
    expect(res.body.lastName).toBe("New");
    expect(res.body.email).toBe("alice.new@test.com");
  });

  // Read C[R]UD
  it("GET /users doit retourner tous les utilisateurs existants", async () => {
    await User.create([
      {
        firstName: "Alice",
        lastName: "Doe",
        email: "alice@test.com",
        password: "pass123",
        phoneNumber: "0123456789",
      },
      {
        firstName: "Bob",
        lastName: "Smith",
        email: "bob@test.com",
        password: "pass123",
        phoneNumber: "0987654321",
      },
    ]);

    const res = await request(app).get("/api/users");
    expect(res.statusCode).toBe(200);
    const firstNames = res.body.map((user: any) => user.firstName);
    expect(firstNames).toContain("Alice");
    expect(firstNames).toContain("Bob");
    expect(res.body.length).toBe(2);
  });

  it("GET /user/:id doit retourner un utilisateur en fonction de son ID", async () => {
    const user = await User.create({
      firstName: "Alice",
      lastName: "Doe",
      email: "alice@test.com",
      password: "pass123",
      phoneNumber: "0123456789",
    });

    const res = await request(app).get(`/api/users/${user._id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.firstName).toBe("Alice");
    expect(res.body.email).toBe("alice@test.com");
  });

  // Update CR[U]D
  it("PUT /users/:id doit modifier une information d'un utilisateur en fonction de son ID", async () => {
    const user = await User.create({
      firstName: "Bob",
      lastName: "Smith",
      email: "bob@test.com",
      password: "pass123",
      phoneNumber: "0123456789",
    });

    const updatedUserData = {
      firstName: "Bob Updated",
      email: "bob.updated@test.com",
    };

    const res = await request(app)
      .put(`/api/users/${user._id}`)
      .send(updatedUserData);

    expect(res.statusCode).toBe(200);
    expect(res.body.firstName).toBe("Bob Updated");
    expect(res.body.email).toBe("bob.updated@test.com");
  });

  // Delete CRU[D]
  it("DELETE /users/:id doit supprimer un utilisateur en fonction de son ID", async () => {
    const user = await User.create({
      firstName: "Eliott",
      lastName: "Johnson",
      email: "eliott@test.com",
      password: "pass123",
      phoneNumber: "0123456789",
    });

    const res = await request(app).delete(`/api/users/${user._id}`);
    expect(res.statusCode).toBe(200);

    const deletedUser = await User.findById(user._id);
    expect(deletedUser).toBeNull();
  });
});

describe("USER password verification", () => {
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
  });

  afterAll(async () => {
    await mongoose.connection.close();
    await mongoServer.stop();
  });

  beforeEach(async () => {
    await User.deleteMany({});
  });

  it("POST /verify-password doit vérifier si le mot de passe correspond à celui crypté dans la BD", async () => {
    const userData = {
      firstName: "Test",
      lastName: "User",
      email: "test@example.com",
      password: "mdpCorrect",
      phoneNumber: "0123456789",
    };

    await request(app).post("/api/users").send(userData);

    const correctPasswordRes = await request(app)
      .post("/api/users/verify-password")
      .send({
        email: "test@example.com",
        password: "mdpCorrect",
      });

    expect(correctPasswordRes.statusCode).toBe(200);
    expect(correctPasswordRes.body.valid).toBe(true);
    expect(correctPasswordRes.body.message).toBe("Mot de passe correct");
  });

  it("POST /verify-password doit retourner une erreur avec un mauvais mot de passe", async () => {
    await request(app).post("/api/users").send({
      firstName: "Test",
      lastName: "User",
      email: "test@example.com",
      password: "mdpCorrect",
      phoneNumber: "0123456789",
    });

    const wrongPasswordRes = await request(app)
      .post("/api/users/verify-password")
      .send({
        email: "test@example.com",
        password: "badPassword",
      });

    expect(wrongPasswordRes.statusCode).toBe(401);
    expect(wrongPasswordRes.body.valid).toBe(false);
    expect(wrongPasswordRes.body.message).toBe("Mot de passe incorrect");
  });

  it("POST /verify-password doit retourner 404 si l'utilisateur n'existe pas", async () => {
    const res = await request(app).post("/api/users/verify-password").send({
      email: "no-user@example.com",
      password: "password",
    });

    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe("Utilisateur non trouvé");
  });

  it("POST /verify-password doit retourner 400 si email ou password manquant", async () => {
    const resNoEmail = await request(app)
      .post("/api/users/verify-password")
      .send({
        password: "password123",
      });

    expect(resNoEmail.statusCode).toBe(400);
    expect(resNoEmail.body.error).toBe("Email et mot de passe requis");

    const resNoPassword = await request(app)
      .post("/api/users/verify-password")
      .send({
        email: "test@example.com",
      });

    expect(resNoPassword.statusCode).toBe(400);
    expect(resNoPassword.body.error).toBe("Email et mot de passe requis");
  });
});
