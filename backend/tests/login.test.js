const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const connectDB = require('../connect/database');
const User = require('../models/userModel');

const testUser = {
    name: 'Jest Test User',
    email: 'jest.test.user@example.com',
    password: 'password123',
};

beforeAll(async () => {
    await connectDB();
    await User.deleteOne({ email: testUser.email });
    await request(app).post('/api/users').send(testUser);
});

afterAll(async () => {
    await User.deleteOne({ email: testUser.email });
    await mongoose.connection.close();
});

describe('POST /api/users/login', () => {
    it('refuzon login me password të gabuar', async () => {
        const response = await request(app)
            .post('/api/users/login')
            .send({ email: testUser.email, password: 'wrongpassword' });

        expect(response.statusCode).toBe(400);
    });

    it('lejon login me kredenciale të sakta', async () => {
        const response = await request(app)
            .post('/api/users/login')
            .send({ email: testUser.email, password: testUser.password });

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('token');
    });
});