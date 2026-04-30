const app = require('../app');
const request = require('supertest');
it('delete recipe based on dish name', async () => {
    const addDish = await request(app).post('/dishes').send({ name: 'Pizza', country: 'Italy', details:'Flat dough with tomato sauce and garlic'});
    expect(addDish.statusCode).toBe(200);
    expect(addDish.body).toHaveProperty('message', 'Dish successfully added');

    const response = await request(app).delete('/dishes').send({ name: 'Pizza'});
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('message', 'Dish successfully deleted');

});