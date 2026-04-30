import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  getHello() {
    return { health: 'ok' };
  }
}
