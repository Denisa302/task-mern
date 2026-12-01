const request = require('supertest');
const app = require('../app');

describe('Task routes - autorizimi', () => {
    it('refuzon GET /api/tasks pa token', async () => {
        const response = await request(app).get('/api/tasks');
        expect(response.statusCode).toBe(401);
    });

    it('refuzon POST /api/tasks pa token', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({ text: 'Test task' });
        expect(response.statusCode).toBe(401);
    });

    it('refuzon PUT /api/tasks/:id pa token', async () => {
        const response = await request(app)
            .put('/api/tasks/507f1f77bcf86cd799439011')
            .send({ text: 'Updated text' });
        expect(response.statusCode).toBe(401);
    });

    it('refuzon DELETE /api/tasks/:id pa token', async () => {
        const response = await request(app).delete('/api/tasks/507f1f77bcf86cd799439011');
        expect(response.statusCode).toBe(401);
    });
});