const request = require('supertest');
const app = require('../app');

describe('POST /api/users (Register)', () => {
    it('refuzon regjistrimin pa email valid', async () => {
        const response = await request(app)
            .post('/api/users')
            .send({ name: 'Test User', email: 'notanemail', password: 'password123' });

        expect(response.statusCode).toBe(400);
    });

    it('refuzon regjistrimin me password shumë të shkurtër', async () => {
        const response = await request(app)
            .post('/api/users')
            .send({ name: 'Test User', email: 'test@test.com', password: '123' });

        expect(response.statusCode).toBe(400);
    });

    it('refuzon regjistrimin pa emër', async () => {
        const response = await request(app)
            .post('/api/users')
            .send({ name: '', email: 'test@test.com', password: 'password123' });

        expect(response.statusCode).toBe(400);
    });
});