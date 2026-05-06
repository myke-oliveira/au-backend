import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { TasksHistoriesRepository } from '../../repositories/tasks-histories-repositoy';
import { TasksRepository } from '../../repositories/tasks-repository';
import { ShowTaskHistoryUseCaseService } from './show-task-history-use-case.service';

describe('ShowTaskHistoryUseCaseService', () => {
  let service: ShowTaskHistoryUseCaseService;
  let tasksRepository: TasksRepository;
  let tasksHistoriesRepository: TasksHistoriesRepository;

  beforeEach(async () => {
    const mockTasksRepository = {
      create: jest.fn(),
      findOne: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const mockTasksHistoriesRepository = {
      create: jest.fn(),
      findOne: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ShowTaskHistoryUseCaseService,
        {
          provide: TasksRepository,
          useValue: mockTasksRepository,
        },
        {
          provide: TasksHistoriesRepository,
          useValue: mockTasksHistoriesRepository,
        },
      ],
    }).compile();

    service = module.get<ShowTaskHistoryUseCaseService>(ShowTaskHistoryUseCaseService);
    tasksRepository = module.get<TasksRepository>(TasksRepository);
    tasksHistoriesRepository = module.get<TasksHistoriesRepository>(TasksHistoriesRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(tasksRepository).toBeDefined();
    expect(tasksHistoriesRepository).toBeDefined();
    expect(service.execute).toBeDefined();
    expect(typeof service.execute).toBe('function');
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should list all task history', () => {

  })
});
