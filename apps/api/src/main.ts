import { createApp } from './app';

async function bootstrap() {
  const port = Number(process.env.PORT ?? '3000');
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT deve ser um inteiro entre 1 e 65535.');
  }

  const app = await createApp();
  app.enableShutdownHooks();
  await app.listen(port, '127.0.0.1');
}

void bootstrap();
