import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Health')
@Controller()
export class HealthController {
  @Get()
  root() {
    return {
      message: 'Enterprise eCommerce Platform API',
      version: '1.0',
      endpoints: {
        health: '/health',
        docs: '/docs',
        api: '/api',
      },
    };
  }

  @Get('health')
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}

