import { beforeEach, describe, expect, it } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { ShowTaskHistoryUseCaseService } from './show-task-history-use-case.service';

describe('ShowTaskHistoryUseCaseService', () => {
  let service: ShowTaskHistoryUseCaseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ShowTaskHistoryUseCaseService],
    }).compile();

    service = module.get<ShowTaskHistoryUseCaseService>(
      ShowTaskHistoryUseCaseService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
