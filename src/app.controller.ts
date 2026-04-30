import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';

@Controller()
export class AppController {
  constructor(private readonly healthService: HealthService) { }

  @Get("health")
  getHello() {
    return this.healthService.getHello();
  }
}
