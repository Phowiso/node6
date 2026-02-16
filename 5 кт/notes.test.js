const chai = require('chai');
const request = require('supertest');
const app = require('../server');
const Note = require('../models/note');

chai.should();

describe('Notes API', () => {
  before(async () => {
    await Note.deleteMany({});
  });

  it('POST /note should create note', async () => {
    const res = await request(app)
      .post('/note')
      .send({ title: 'Test', content: 'Content' });
    res.status.should.equal(201);
    res.body.should.have.property('title').equal('Test');
  });

  it('GET /notes should return all notes', async () => {
    const res = await request(app).get('/notes');
    res.status.should.equal(200);
    res.body.should.be.an('array');
  });
});