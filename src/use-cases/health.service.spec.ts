import { describe, expect, it } from '@jest/globals';
import { HealthService } from './health.service';

describe('HealthService', () => {
  it('should be defined', () => {
    const service = new HealthService();

    expect(service).toBeDefined();
    expect(service.getHello).toBeDefined();
    expect(typeof service.getHello).toBe('function');
  });

  it('should return health status object', () => {
    const service = new HealthService();

    const result = service.getHello();

    expect(result).toEqual({ health: 'ok' });
  });
});
