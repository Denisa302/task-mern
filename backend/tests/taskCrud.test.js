const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const connectDB = require('../connect/database');
const User = require('../models/userModel');
const Task = require('../models/taskModel');

const owner = {
    name: 'Task Owner',
    email: 'jest.task.owner@example.com',
    password: 'password123',
};

const otherUser = {
    name: 'Other User',
    email: 'jest.other.user@example.com',
    password: 'password123',
};

let ownerToken;
let otherToken;
let taskId;

beforeAll(async () => {
    await connectDB();

    await User.deleteOne({ email: owner.email });
    await User.deleteOne({ email: otherUser.email });

    await request(app).post('/api/users').send(owner);
    await request(app).post('/api/users').send(otherUser);

    const ownerLogin = await request(app)
        .post('/api/users/login')
        .send({ email: owner.email, password: owner.password });
    ownerToken = ownerLogin.body.token;

    const otherLogin = await request(app)
        .post('/api/users/login')
        .send({ email: otherUser.email, password: otherUser.password });
    otherToken = otherLogin.body.token;
});

afterAll(async () => {
    await Task.deleteMany({ text: { $regex: '^Jest CRUD Task' } });
    await User.deleteOne({ email: owner.email });
    await User.deleteOne({ email: otherUser.email });
    await mongoose.connection.close();
});

describe('Task CRUD', () => {
    it('krijon një task të ri (Create)', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .set('Authorization', `Bearer ${ownerToken}`)
            .send({ text: 'Jest CRUD Task' });

        expect(response.statusCode).toBe(200);
        expect(response.body.text).toBe('Jest CRUD Task');
        taskId = response.body._id;
    });

    it('kthen task-un e krijuar te lista (Read)', async () => {
        const response = await request(app)
            .get('/api/tasks')
            .set('Authorization', `Bearer ${ownerToken}`);

        expect(response.statusCode).toBe(200);
        const found = response.body.find(t => t._id === taskId);
        expect(found).toBeDefined();
    });

    it('përditëson task-un (Update)', async () => {
        const response = await request(app)
            .put(`/api/tasks/${taskId}`)
            .set('Authorization', `Bearer ${ownerToken}`)
            .send({ text: 'Jest CRUD Task - Updated' });

        expect(response.statusCode).toBe(200);
        expect(response.body.text).toBe('Jest CRUD Task - Updated');
    });

    it('refuzon update nga një user tjetër (ownership check)', async () => {
        const response = await request(app)
            .put(`/api/tasks/${taskId}`)
            .set('Authorization', `Bearer ${otherToken}`)
            .send({ text: 'Hacked!' });

        expect(response.statusCode).toBe(401);
    });

    it('refuzon delete nga një user tjetër (ownership check)', async () => {
        const response = await request(app)
            .delete(`/api/tasks/${taskId}`)
            .set('Authorization', `Bearer ${otherToken}`);

        expect(response.statusCode).toBe(401);
    });

    it('fshin task-un (Delete)', async () => {
        const response = await request(app)
            .delete(`/api/tasks/${taskId}`)
            .set('Authorization', `Bearer ${ownerToken}`);

        expect(response.statusCode).toBe(200);
    });
});