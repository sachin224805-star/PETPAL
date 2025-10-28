const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const User = require('../models/User');
const Pet = require('../models/Pet');

const petController = require('../controllers/petController');

describe('Pet routes (integration)', () => {
  let mongod;
  let app;
  let serverUser;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });

    // create a user to act as authenticated user
    serverUser = await User.create({ name: 'Test', email: 'test@local', password: 'x' });

    // simple express app mounting the controller routes and an auth shim
    app = express();
    app.use(express.json());

    // auth shim middleware: attach serverUser as req.user
    app.use((req, res, next) => {
      req.user = serverUser;
      next();
    });

    app.post('/api/pets', petController.createPet);
    app.get('/api/pets', petController.getPetsForUser);
    app.get('/api/pets/:id', petController.getPetById);
    app.put('/api/pets/:id', petController.updatePet);
    app.delete('/api/pets/:id', petController.deletePet);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongod.stop();
  });

  afterEach(async () => {
    await Pet.deleteMany({});
  });

  test('create and fetch pets', async () => {
    const createRes = await request(app).post('/api/pets').send({ name: 'Nala' });
    expect(createRes.status).toBe(201);
    expect(createRes.body).toHaveProperty('_id');

    const listRes = await request(app).get('/api/pets');
    expect(listRes.status).toBe(200);
    expect(Array.isArray(listRes.body)).toBe(true);
    expect(listRes.body.length).toBe(1);

    const id = createRes.body._id;
    const getRes = await request(app).get(`/api/pets/${id}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.name).toBe('Nala');
  });

  test('update and delete pet', async () => {
    const createRes = await request(app).post('/api/pets').send({ name: 'Rex' });
    const id = createRes.body._id;

    const updateRes = await request(app).put(`/api/pets/${id}`).send({ notes: 'Updated notes' });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.notes).toBe('Updated notes');

    const delRes = await request(app).delete(`/api/pets/${id}`);
    expect(delRes.status).toBe(200);
    expect(delRes.body).toHaveProperty('message');
  });
});
