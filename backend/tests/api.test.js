const { describe, it, before } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const bcrypt = require('bcryptjs');
const prisma = require('../src/config/prisma');
const app = require('../src/app');

describe('SEFTECH REST API', () => {
  let adminToken = '';

  before(async () => {
    const hash = await bcrypt.hash('SecretPass123', 10);

    Object.defineProperty(prisma, 'siteSetting', {
      value: {
        findFirst: async () => ({
          id: 1,
          companyName: 'SEFTECH India Pvt. Ltd.',
          email: 'Info@Seftech.In',
        }),
      },
      configurable: true,
    });
    Object.defineProperty(prisma, 'navigationItem', {
      value: { findMany: async () => [] },
      configurable: true,
    });
    Object.defineProperty(prisma, 'project', {
      value: {
        findMany: async () => [
          {
            id: 1,
            slug: 'komenda-sugar-factory-ghana',
            title: 'Komenda Sugar Factory',
            status: 'COMPLETED',
            images: [],
          },
        ],
        count: async () => 17,
      },
      configurable: true,
    });
    Object.defineProperty(prisma, 'service', {
      value: {
        findMany: async () => [
          { id: 1, slug: 'epc-turnkey-projects', title: 'EPC Projects', highlights: [] },
        ],
        count: async () => 6,
      },
      configurable: true,
    });
    Object.defineProperty(prisma, 'contactEnquiry', {
      value: {
        create: async ({ data }) => ({ id: 101, ...data, createdAt: new Date() }),
        findMany: async () => [],
        count: async () => 0,
      },
      configurable: true,
    });
    Object.defineProperty(prisma, 'adminUser', {
      value: {
        findUnique: async ({ where }) => {
          if (where.email === 'admin@seftech.in' || where.id === 1) {
            return {
              id: 1,
              email: 'admin@seftech.in',
              name: 'Admin',
              role: 'ADMIN',
              passwordHash: hash,
            };
          }
          return null;
        },
      },
      configurable: true,
    });
  });

  it('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'ok');
  });

  it('GET /api/public/bootstrap returns settings, services, and projects', async () => {
    const res = await request(app).get('/api/public/bootstrap');
    assert.equal(res.status, 200);
    assert.equal(res.body.settings.companyName, 'SEFTECH India Pvt. Ltd.');
    assert.equal(res.body.services.length, 1);
    assert.equal(res.body.featuredProjects.length, 1);
  });

  it('POST /api/public/enquiries validates required fields', async () => {
    const res = await request(app).post('/api/public/enquiries').send({
      name: 'A',
      email: 'invalid-email',
      phone: '123',
      sector: 'Power',
      message: 'short',
    });
    assert.equal(res.status, 400);
    assert.equal(res.body.error, 'Validation failed');
  });

  it('POST /api/public/enquiries creates enquiry with valid data', async () => {
    const res = await request(app).post('/api/public/enquiries').send({
      name: 'Rajesh Sharma',
      company: 'EPC Partners Ltd.',
      email: 'rajesh@example.com',
      phone: '+91-9876543210',
      sector: 'Power & Renewable Energy Project',
      message: 'Requesting technical proposal for 5 MW solar and substation turnkey package.',
    });
    assert.equal(res.status, 201);
    assert.equal(res.body.enquiry.id, 101);
  });

  it('GET /api/admin/stats rejects unauthenticated requests', async () => {
    const res = await request(app).get('/api/admin/stats');
    assert.equal(res.status, 401);
  });

  it('POST /api/auth/login authenticates admin and grants access to /api/admin/stats', async () => {
    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'admin@seftech.in',
      password: 'SecretPass123',
    });
    assert.equal(loginRes.status, 200);
    assert.ok(loginRes.body.token);
    adminToken = loginRes.body.token;

    const statsRes = await request(app)
      .get('/api/admin/stats')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(statsRes.status, 200);
    assert.equal(statsRes.body.stats.projectsCount, 17);
  });

  it('POST /api/auth/login sanitizes Prisma initialization errors', async () => {
    const originalFindUnique = prisma.adminUser.findUnique;
    prisma.adminUser.findUnique = async () => {
      const err = new Error('Authentication failed against database server at C:\\secret\\path');
      err.name = 'PrismaClientInitializationError';
      throw err;
    };

    const res = await request(app).post('/api/auth/login').send({
      email: 'admin@seftech.in',
      password: 'SecretPass123',
    });

    prisma.adminUser.findUnique = originalFindUnique;
    assert.equal(res.status, 503);
    assert.equal(
      res.body.error,
      'Database service unavailable. Please check PostgreSQL connection settings.'
    );
  });
});
