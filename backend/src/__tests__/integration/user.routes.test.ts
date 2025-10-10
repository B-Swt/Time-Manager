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
      role: "employee",
    };

    const res = await request(app).post("/api/users").send(data);
    expect(res.statusCode).toBe(200);
    expect(res.body.firstName).toBe("Alice");
    expect(res.body.lastName).toBe("New");
    expect(res.body.email).toBe("alice.new@test.com");
    expect(res.body.role).toBe("employee");
  });

  it("POST /users doit créer un manager et le retourner", async () => {
    const data = {
      firstName: "Bob",
      lastName: "Manager",
      email: "bob.manager@test.com",
      password: "pass123",
      phoneNumber: "0123456789",
      role: "manager",
    };

    const res = await request(app).post("/api/users").send(data);
    expect(res.statusCode).toBe(200);
    expect(res.body.firstName).toBe("Bob");
    expect(res.body.lastName).toBe("Manager");
    expect(res.body.email).toBe("bob.manager@test.com");
    expect(res.body.role).toBe("manager");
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
        role: "employee",
      },
      {
        firstName: "Bob",
        lastName: "Smith",
        email: "bob@test.com",
        password: "pass123",
        phoneNumber: "0987654321",
        role: "manager",
      },
    ]);

    const res = await request(app).get("/api/users");
    expect(res.statusCode).toBe(200);
    const firstNames = res.body.map((user: any) => user.firstName);
    expect(firstNames).toContain("Alice");
    expect(firstNames).toContain("Bob");
    expect(res.body.length).toBe(2);

    // Vérifier les rôles
    const alice = res.body.find((user: any) => user.firstName === "Alice");
    const bob = res.body.find((user: any) => user.firstName === "Bob");
    expect(alice.role).toBe("employee");
    expect(bob.role).toBe("manager");
  });

  it("GET /user/:id doit retourner un utilisateur en fonction de son ID", async () => {
    const user = await User.create({
      firstName: "Alice",
      lastName: "Doe",
      email: "alice@test.com",
      password: "pass123",
      phoneNumber: "0123456789",
      role: "employee",
    });

    const res = await request(app).get(`/api/users/${user._id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.firstName).toBe("Alice");
    expect(res.body.email).toBe("alice@test.com");
    expect(res.body.role).toBe("employee");
  });

  // Update CR[U]D
  it("PUT /users/:id doit modifier une information d'un utilisateur en fonction de son ID", async () => {
    const user = await User.create({
      firstName: "Bob",
      lastName: "Smith",
      email: "bob@test.com",
      password: "pass123",
      phoneNumber: "0123456789",
      role: "employee",
    });

    const updatedUserData = {
      firstName: "Bob Updated",
      email: "bob.updated@test.com",
      role: "manager",
    };

    const res = await request(app)
      .put(`/api/users/${user._id}`)
      .send(updatedUserData);

    expect(res.statusCode).toBe(200);
    expect(res.body.firstName).toBe("Bob Updated");
    expect(res.body.email).toBe("bob.updated@test.com");
    expect(res.body.role).toBe("manager");
  });

  // Delete CRU[D]
  it("DELETE /users/:id doit supprimer un utilisateur en fonction de son ID", async () => {
    const user = await User.create({
      firstName: "Eliott",
      lastName: "Johnson",
      email: "eliott@test.com",
      password: "pass123",
      phoneNumber: "0123456789",
      role: "employee",
    });

    const res = await request(app).delete(`/api/users/${user._id}`);
    expect(res.statusCode).toBe(200);

    const deletedUser = await User.findById(user._id);
    expect(deletedUser).toBeNull();
  });

  // Tests spécifiques aux rôles
  it("doit filtrer les utilisateurs par rôle manager", async () => {
    await User.create([
      {
        firstName: "Manager1",
        lastName: "Doe",
        email: "manager1@test.com",
        password: "pass123",
        phoneNumber: "0123456789",
        role: "manager",
      },
      {
        firstName: "Employee1",
        lastName: "Smith",
        email: "employee1@test.com",
        password: "pass123",
        phoneNumber: "0987654321",
        role: "employee",
      },
      {
        firstName: "Manager2",
        lastName: "Wilson",
        email: "manager2@test.com",
        password: "pass123",
        phoneNumber: "0555666777",
        role: "manager",
      },
    ]);

    const res = await request(app).get("/api/users");
    expect(res.statusCode).toBe(200);

    const managers = res.body.filter((user: any) => user.role === "manager");
    const employees = res.body.filter((user: any) => user.role === "employee");

    expect(managers.length).toBe(2);
    expect(employees.length).toBe(1);
    expect(managers[0].firstName).toMatch(/Manager/);
    expect(employees[0].firstName).toBe("Employee1");
  });

  it("ne doit pas permettre de créer un utilisateur sans rôle", async () => {
    const data = {
      firstName: "NoRole",
      lastName: "User",
      email: "norole@test.com",
      password: "pass123",
      phoneNumber: "0123456789",
    };

    const res = await request(app).post("/api/users").send(data);
    // Le test devrait échouer car le rôle est requis
    expect(res.statusCode).not.toBe(200);
  });
});
