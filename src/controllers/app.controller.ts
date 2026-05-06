import { Controller, Get } from '@nestjs/common';
import { HealthService } from '../use-cases/health.service';

@Controller()
export class AppController {
  constructor(private readonly healthService: HealthService) { }

  @Get('health')
  getHealthStatus() {
    return this.healthService.getHello();
  }
}
