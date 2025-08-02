const request = require('supertest');
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Mock the database models
jest.mock('../model/createusermodel');
jest.mock('../model/cardiomodel');
jest.mock('../model/weightmodel');
jest.mock('../model/yogamodel');
jest.mock('../model/requestmodel');
jest.mock('../model/announcementmodel');

const User = require('../model/createusermodel');
const Cardio = require('../model/cardiomodel');
const WeightSession = require('../model/weightmodel');
const Yoga = require('../model/yogamodel');
const Request = require('../model/requestmodel');
const Announcement = require('../model/announcementmodel');

// Create a test app
const app = express();
app.use(express.json());

// Mock middleware
const mockAuthGuard = (req, res, next) => {
  req.user = { id: 1, email: 'test@test.com', role: 'user' };
  next();
};

const mockAdminGuard = (req, res, next) => {
  req.user = { id: 1, email: 'admin@test.com', role: 'admin' };
  next();
};

// Mock the middleware modules
jest.mock('../middleware/authguard', () => {
  return jest.fn((req, res, next) => {
    req.user = { id: 1, email: 'test@test.com', role: 'user' };
    next();
  });
});

jest.mock('../middleware/isadmin', () => {
  return jest.fn((req, res, next) => {
    req.user = { id: 1, email: 'admin@test.com', role: 'admin' };
    next();
  });
});

// Import and apply routes
const loginRoutes = require('../router/login');
const cardioRoutes = require('../router/cardioroute');
const weightRoutes = require('../router/weightroute');
const yogaRoutes = require('../router/yogaroute');
const requestRoutes = require('../router/requestroute');
const announcementRoutes = require('../router/announcementroute');

app.use('/api/login', loginRoutes);
app.use('/api/cardio', cardioRoutes);
app.use('/api/weight', weightRoutes);
app.use('/api/yoga', yogaRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/announcements', announcementRoutes);

describe('Backend API Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Test 1: User Login - Success
  describe('POST /api/login/login', () => {
    it('should login user with valid credentials', async () => {
      const mockUser = {
        id: 1,
        email: 'test@test.com',
        password: await bcrypt.hash('password123', 10),
        role: 'user',
        name: 'Test User'
      };

      User.findOne.mockResolvedValue(mockUser);

      const response = await request(app)
        .post('/api/login/login')
        .send({
          email: 'test@test.com',
          password: 'password123'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Login successful');
      expect(response.body.token).toBeDefined();
      expect(response.body.user).toEqual({
        id: 1,
        email: 'test@test.com',
        role: 'user',
        name: 'Test User'
      });
    });
  });

  // Test 2: User Login - Invalid Credentials
  it('should return error for invalid credentials', async () => {
    const mockUser = {
      id: 1,
      email: 'test@test.com',
      password: await bcrypt.hash('password123', 10),
      role: 'user',
      name: 'Test User'
    };

    User.findOne.mockResolvedValue(mockUser);

    const response = await request(app)
      .post('/api/login/login')
      .send({
        email: 'test@test.com',
        password: 'wrongpassword'
      });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Invalid credentials');
  });

  // Test 3: User Login - User Not Found
  it('should return error when user not found', async () => {
    User.findOne.mockResolvedValue(null);

    const response = await request(app)
      .post('/api/login/login')
      .send({
        email: 'nonexistent@test.com',
        password: 'password123'
      });

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('User not found');
  });

  // Test 4: Get All Cardio Sessions
  it('should get all cardio sessions', async () => {
    const mockCardios = [
      { id: 1, title: 'Morning Run', description: '30 minute run' },
      { id: 2, title: 'Evening Walk', description: '45 minute walk' }
    ];

    Cardio.findAll.mockResolvedValue(mockCardios);

    const response = await request(app)
      .get('/api/cardio/sessions');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(2);
    expect(response.body.data[0].title).toBe('Morning Run');
  });

  // Test 5: Create Cardio Session (Admin Only)
  it('should create a new cardio session as admin', async () => {
    const mockCardio = {
      id: 1,
      title: 'Morning Run',
      description: '30 minute run',
      createdBy: 1
    };

    Cardio.create.mockResolvedValue(mockCardio);

    const response = await request(app)
      .post('/api/cardio/sessions')
      .send({
        title: 'Morning Run',
        description: '30 minute run'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Cardio session created successfully');
    expect(response.body.data.title).toBe('Morning Run');
  });

  // Test 6: Update Cardio Session
  it('should update an existing cardio session', async () => {
    const mockCardio = {
      id: 1,
      title: 'Updated Run',
      description: 'Updated description'
    };

    Cardio.findByPk.mockResolvedValue(mockCardio);
    mockCardio.update = jest.fn().mockResolvedValue(mockCardio);

    const response = await request(app)
      .put('/api/cardio/sessions/1')
      .send({
        title: 'Updated Run',
        description: 'Updated description'
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Cardio session updated successfully');
  });

  // Test 7: Delete Cardio Session
  it('should delete a cardio session', async () => {
    const mockCardio = {
      id: 1,
      title: 'Morning Run',
      description: '30 minute run'
    };

    Cardio.findByPk.mockResolvedValue(mockCardio);
    mockCardio.destroy = jest.fn().mockResolvedValue(1);

    const response = await request(app)
      .delete('/api/cardio/sessions/1');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Cardio session deleted successfully');
  });

  // Test 8: Get All Weight Sessions
  it('should get all weight training sessions', async () => {
    const mockWeights = [
      { id: 1, exercise: 'Bench Press', sets: 3, reps: 10, weight: 135 },
      { id: 2, exercise: 'Squats', sets: 4, reps: 12, weight: 185 }
    ];

    WeightSession.findAll.mockResolvedValue(mockWeights);

    const response = await request(app)
      .get('/api/weight/sessions');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(2);
    expect(response.body.data[0].exercise).toBe('Bench Press');
  });

  // Test 9: Create Weight Session
  it('should create a new weight training session', async () => {
    const mockWeight = {
      id: 1,
      title: 'Bench Press Workout',
      description: '3 sets of 10 reps at 135 lbs'
    };

    WeightSession.create.mockResolvedValue(mockWeight);

    const response = await request(app)
      .post('/api/weight/sessions')
      .send({
        title: 'Bench Press Workout',
        description: '3 sets of 10 reps at 135 lbs'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(false);  // testing the fail
    expect(response.body.message).toBe('Weight training session created successfully');
    expect(response.body.data.title).toBe('Bench Press Workout');
  });

  // Test 10: Get All Yoga Sessions
  it('should get all yoga sessions', async () => {
    const mockYogas = [
      { id: 1, pose: 'Downward Dog', duration: 5, difficulty: 'Beginner' },
      { id: 2, pose: 'Warrior Pose', duration: 3, difficulty: 'Intermediate' }
    ];

    Yoga.findAll.mockResolvedValue(mockYogas);

    const response = await request(app)
      .get('/api/yoga/sessions');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(2);
    expect(response.body.data[0].pose).toBe('Downward Dog');
  });
});