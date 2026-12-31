import { Controller, Get } from '@nestjs/common';
import type { HealthResponse } from '@personal-finance/contracts';

@Controller('health')
export class HealthController {
  @Get()
  check(): HealthResponse {
    return { status: 'ok' };
  }
}
