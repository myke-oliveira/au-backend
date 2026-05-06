import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { Task } from '../../entities/task';
import { TaskStatus } from '../../entities/task-status';
import { TasksRepository } from '../../repositories/tasks-repository';
import { GetKanbanUseCaseService } from './get-kanban-use-case.service';

describe('GetKanbanUseCaseService', () => {
  let service: GetKanbanUseCaseService;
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
        GetKanbanUseCaseService,
        {
          provide: TasksRepository,
          useValue: mockTasksRepository,
        },
      ],
    }).compile();

    service = module.get<GetKanbanUseCaseService>(GetKanbanUseCaseService);
    tasksRepository = module.get<TasksRepository>(TasksRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(tasksRepository).toBeDefined();
    expect(service.execute).toBeDefined();
    expect(typeof service.execute).toBe('function');
  });

  describe('execute', () => {
    it('should return an empty kanban board when no tasks exist', async () => {
      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce([]);

      const result = await service.execute();

      expect(result).toEqual({ DONE: [], 'IN_PROGRESS': [], TODO: [] });
      expect(tasksRepository.findMany).toHaveBeenCalledWith({});
    });

    it('should group tasks by status', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Description 1',
          status: TaskStatus.TODO,
        },
        {
          id: '2',
          title: 'Task 2',
          description: 'Description 2',
          status: TaskStatus.IN_PROGRESS,
        },
        {
          id: '3',
          title: 'Task 3',
          description: 'Description 3',
          status: TaskStatus.DONE,
        },
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(result).toHaveProperty('TODO');
      expect(result).toHaveProperty('IN_PROGRESS');
      expect(result).toHaveProperty('DONE');
      expect(result['TODO']).toHaveLength(1);
      expect(result['IN_PROGRESS']).toHaveLength(1);
      expect(result['DONE']).toHaveLength(1);
    });

    it('should group multiple tasks with the same status', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Description 1',
          status: TaskStatus.TODO,
        },
        {
          id: '2',
          title: 'Task 2',
          description: 'Description 2',
          status: TaskStatus.TODO,
        },
        {
          id: '3',
          title: 'Task 3',
          description: 'Description 3',
          status: TaskStatus.TODO,
        },
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(result['TODO']).toHaveLength(3);
      expect(result['TODO']).toEqual(mockTasks);
    });

    it('should return tasks with all their properties', async () => {
      const mockTask: Task = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        title: 'Test Task',
        description: 'Test Description',
        status: TaskStatus.IN_PROGRESS,
      };

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce([mockTask]);

      const result = await service.execute();

      expect(result['IN_PROGRESS'][0]).toEqual(mockTask);
      expect(result['IN_PROGRESS'][0].id).toBe(mockTask.id);
      expect(result['IN_PROGRESS'][0].title).toBe(mockTask.title);
      expect(result['IN_PROGRESS'][0].description).toBe(mockTask.description);
      expect(result['IN_PROGRESS'][0].status).toBe(mockTask.status);
    });

    it('should handle tasks with mixed statuses', async () => {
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
          status: TaskStatus.IN_PROGRESS,
        },
        {
          id: '4',
          title: 'Task 4',
          description: 'Desc 4',
          status: TaskStatus.DONE,
        },
        {
          id: '5',
          title: 'Task 5',
          description: 'Desc 5',
          status: TaskStatus.DONE,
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

      expect(result['TODO']).toHaveLength(2);
      expect(result['IN_PROGRESS']).toHaveLength(1);
      expect(result['DONE']).toHaveLength(3);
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

    it('should return an object as kanban board', async () => {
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

      expect(typeof result).toBe('object');
      expect(result !== null).toBe(true);
      expect(Array.isArray(result)).toBe(false);
    });

    it('should preserve task order within each status group', async () => {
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
      ];

      jest.spyOn(tasksRepository, 'findMany').mockResolvedValueOnce(mockTasks);

      const result = await service.execute();

      expect(result['TODO'][0].id).toBe('1');
      expect(result['TODO'][1].id).toBe('2');
      expect(result['TODO'][2].id).toBe('3');
    });

    it('should handle multiple consecutive kanban queries', async () => {
      const mockTasks1: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          description: 'Desc 1',
          status: TaskStatus.TODO,
        },
      ];

      const mockTasks2: Task[] = [
        {
          id: '2',
          title: 'Task 2',
          description: 'Desc 2',
          status: TaskStatus.DONE,
        },
      ];

      jest
        .spyOn(tasksRepository, 'findMany')
        .mockResolvedValueOnce(mockTasks1)
        .mockResolvedValueOnce(mockTasks2);

      const result1 = await service.execute();
      const result2 = await service.execute();

      expect(result1).toHaveProperty('TODO');
      expect(result2).toHaveProperty('DONE');
      expect(tasksRepository.findMany).toHaveBeenCalledTimes(2);
    });
  });
});
