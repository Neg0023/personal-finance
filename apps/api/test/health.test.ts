import type { INestApplication } from '@nestjs/common';
import type { HealthResponse } from '@personal-finance/contracts';
import request from 'supertest';
import { createApp } from '../src/app';

let app: INestApplication;

beforeAll(async () => {
  app = await createApp({ logger: false });
  await app.init();
});

afterAll(async () => {
  await app?.close();
});

test('reports that the API process is running', async () => {
  const response: HealthResponse = { status: 'ok' };

  await request(app.getHttpServer())
    .get('/v1/health')
    .expect('Content-Type', /json/)
    .expect(200, response);
});
