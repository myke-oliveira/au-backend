import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { Task } from '../../entities/task';
import { TaskStatus } from '../../entities/task-status';
import { TasksRepository } from '../../repositories/tasks-repository';
import { GetTasksDashboardUseCaseService } from './get-tasks-dashboard-use-case.service';

describe('GetTasksDashboardUseCaseService', () => {
  let service: GetTasksDashboardUseCaseService;
  let tasksRepository: TasksRepository;

  beforeEach(async () => {
    const mockTasksRepository = {
      create: jest.fn(),
      findOne: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetTasksDashboardUseCaseService,
        {
          provide: TasksRepository,
          useValue: mockTasksRepository,
        },
      ],
    }).compile();

    service = module.get<GetTasksDashboardUseCaseService>(
      GetTasksDashboardUseCaseService,
    );
    tasksRepository = module.get<TasksRepository>(TasksRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(tasksRepository).toBeDefined();
    expect(service.execute).toBeDefined();
    expect(typeof service.execute).toBe('function');
  });

  describe('execute', () => {
    it('should return dashboard with zeros when no tasks exist', async () => {
      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce([]);

      const result = await service.execute();

      expect(result.total).toBe(0);
      expect(result.TODO).toBe(0);
      expect(result.IN_PROGRESS).toBe(0);
      expect(result.DONE).toBe(0);
      expect(result.concludedPercentage).toBe(0);
    });

    it('should count tasks correctly by status', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Desc 1',
          status: TaskStatus.TODO,
        },
        {
          id: '2',
          title: 'Task 2',
          description: 'Desc 2',
          status: TaskStatus.IN_PROGRESS,
        },
        {
          id: '3',
          title: 'Task 3',
          description: 'Desc 3',
          status: TaskStatus.DONE,
        },
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(result.total).toBe(3);
      expect(result.TODO).toBe(1);
      expect(result['IN_PROGRESS']).toBe(1);
      expect(result.DONE).toBe(1);
    });

    it('should calculate concluded percentage correctly', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Desc 1',
          status: TaskStatus.TODO,
        },
        {
          id: '2',
          title: 'Task 2',
          description: 'Desc 2',
          status: TaskStatus.TODO,
        },
        {
          id: '3',
          title: 'Task 3',
          description: 'Desc 3',
          status: TaskStatus.DONE,
        },
        {
          id: '4',
          title: 'Task 4',
          description: 'Desc 4',
          status: TaskStatus.DONE,
        },
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(result.total).toBe(4);
      expect(result.DONE).toBe(2);
      expect(result.concludedPercentage).toBe(50);
    });

    it('should return 100% concluded when all tasks are DONE', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Desc 1',
          status: TaskStatus.DONE,
        },
        {
          id: '2',
          title: 'Task 2',
          description: 'Desc 2',
          status: TaskStatus.DONE,
        },
        {
          id: '3',
          title: 'Task 3',
          description: 'Desc 3',
          status: TaskStatus.DONE,
        },
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(result.total).toBe(3);
      expect(result.DONE).toBe(3);
      expect(result.concludedPercentage).toBe(100);
    });

    it('should return 0% concluded when no tasks are DONE', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Desc 1',
          status: TaskStatus.TODO,
        },
        {
          id: '2',
          title: 'Task 2',
          description: 'Desc 2',
          status: TaskStatus.IN_PROGRESS,
        },
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(result.DONE).toBe(0);
      expect(result.concludedPercentage).toBe(0);
    });

    it('should handle mixed task statuses with proper counting', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Desc 1',
          status: TaskStatus.TODO,
        },
        {
          id: '2',
          title: 'Task 2',
          description: 'Desc 2',
          status: TaskStatus.TODO,
        },
        {
          id: '3',
          title: 'Task 3',
          description: 'Desc 3',
          status: TaskStatus.TODO,
        },
        {
          id: '4',
          title: 'Task 4',
          description: 'Desc 4',
          status: TaskStatus.IN_PROGRESS,
        },
        {
          id: '5',
          title: 'Task 5',
          description: 'Desc 5',
          status: TaskStatus.IN_PROGRESS,
        },
        {
          id: '6',
          title: 'Task 6',
          description: 'Desc 6',
          status: TaskStatus.DONE,
        },
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(result.total).toBe(6);
      expect(result.TODO).toBe(3);
      expect(result['IN_PROGRESS']).toBe(2);
      expect(result.DONE).toBe(1);
      expect(result.concludedPercentage).toBeCloseTo(16.67, 1);
    });

    it('should call tasksRepository.findMany with empty filter object', async () => {
      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce([]);

      await service.execute();

      expect(tasksRepository.findMany).toHaveBeenCalledWith({});
      expect(tasksRepository.findMany).toHaveBeenCalledTimes(1);
    });

    it('should throw an error if tasksRepository.findMany fails', async () => {
      const error = new Error('Database error');
      jest.spyOn(tasksRepository, 'findMany').mockRejectedValueOnce(error);

      await expect(service.execute()).rejects.toThrow('Database error');
    });

    it('should return dashboard object with all required properties', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Desc 1',
          status: TaskStatus.TODO,
        },
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(result).toHaveProperty('total');
      expect(result).toHaveProperty('TODO');
      expect(result).toHaveProperty('IN_PROGRESS');
      expect(result).toHaveProperty('DONE');
      expect(result).toHaveProperty('concludedPercentage');
    });

    it('should have correct data types for dashboard properties', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Desc 1',
          status: TaskStatus.DONE,
        },
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(typeof result.total).toBe('number');
      expect(typeof result.TODO).toBe('number');
      expect(typeof result['IN_PROGRESS']).toBe('number');
      expect(typeof result.DONE).toBe('number');
      expect(typeof result.concludedPercentage).toBe('number');
    });

    it('should handle percentage calculation with decimal values', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Desc 1',
          status: TaskStatus.DONE,
        },
        {
          id: '2',
          title: 'Task 2',
          description: 'Desc 2',
          status: TaskStatus.TODO,
        },
        {
          id: '3',
          title: 'Task 3',
          description: 'Desc 3',
          status: TaskStatus.TODO,
        },
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(result.total).toBe(3);
      expect(result.DONE).toBe(1);
      expect(result.concludedPercentage).toBeCloseTo(33.33, 1);
    });

    it('should handle multiple consecutive dashboard queries', async () => {
      const mockTasks1: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Desc 1',
          status: TaskStatus.DONE,
        },
      ];

      const mockTasks2: Task[] = [
        {
          id: '2',
          title: 'Task 2',
          description: 'Desc 2',
          status: TaskStatus.TODO,
        },
        {
          id: '3',
          title: 'Task 3',
          description: 'Desc 3',
          status: TaskStatus.DONE,
        },
      ];

      jest
        .spyOn(tasksRepository, 'findMany')
        .mockResolvedValueOnce(mockTasks1)
        .mockResolvedValueOnce(mockTasks2);

      const result1 = await service.execute();
      const result2 = await service.execute();

      expect(result1.total).toBe(1);
      expect(result1.concludedPercentage).toBe(100);
      expect(result2.total).toBe(2);
      expect(result2.concludedPercentage).toBe(50);
      expect(tasksRepository.findMany).toHaveBeenCalledTimes(2);
    });

    it('should correctly sum tasks with one status having multiple items', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Desc 1',
          status: TaskStatus.IN_PROGRESS,
        },
        {
          id: '2',
          title: 'Task 2',
          description: 'Desc 2',
          status: TaskStatus.IN_PROGRESS,
        },
        {
          id: '3',
          title: 'Task 3',
          description: 'Desc 3',
          status: TaskStatus.IN_PROGRESS,
        },
        {
          id: '4',
          title: 'Task 4',
          description: 'Desc 4',
          status: TaskStatus.IN_PROGRESS,
        },
        {
          id: '5',
          title: 'Task 5',
          description: 'Desc 5',
          status: TaskStatus.IN_PROGRESS,
        },
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(result.total).toBe(5);
      expect(result.TODO).toBe(0);
      expect(result['IN_PROGRESS']).toBe(5);
      expect(result.DONE).toBe(0);
      expect(result.concludedPercentage).toBe(0);
    });
  });
});
