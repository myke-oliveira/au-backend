import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { Task } from '../../entities/task';
import { TaskStatus } from '../../entities/task-status';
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

    service = module.get<ShowTaskHistoryUseCaseService>(
      ShowTaskHistoryUseCaseService,
    );
    tasksRepository = module.get<TasksRepository>(TasksRepository);
    tasksHistoriesRepository = module.get<TasksHistoriesRepository>(
      TasksHistoriesRepository,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(tasksRepository).toBeDefined();
    expect(tasksHistoriesRepository).toBeDefined();
    expect(service.execute).toBeDefined();
    expect(typeof service.execute).toBe('function');
  });

  describe('execute', () => {
    it('should return an empty array when no task history exists', async () => {
      jest
        .spyOn(tasksHistoriesRepository, 'findMany')
        .mockResolvedValueOnce([]);

      const result = await service.execute();

      expect(result).toEqual([]);
      expect(tasksHistoriesRepository.findMany).toHaveBeenCalledWith({});
      expect(tasksRepository.findOne).not.toHaveBeenCalled();
    });

    it('should list tasks from unique task ids found in history', async () => {
      const histories = [{ taskId: 'task-1' }, { taskId: 'task-2' }];

      const task1: Task = {
        id: 'task-1',
        title: 'Task 1',
        description: 'Description 1',
        status: TaskStatus.TODO,
      };

      const task2: Task = {
        id: 'task-2',
        title: 'Task 2',
        description: 'Description 2',
        status: TaskStatus.DONE,
      };

      jest
        .spyOn(tasksHistoriesRepository, 'findMany')
        .mockResolvedValueOnce(histories as any);
      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(task1)
        .mockResolvedValueOnce(task2);

      const result = await service.execute();

      expect(result).toEqual([task1, task2]);
      expect(tasksHistoriesRepository.findMany).toHaveBeenCalledWith({});
      expect(tasksRepository.findOne).toHaveBeenNthCalledWith(1, 'task-1');
      expect(tasksRepository.findOne).toHaveBeenNthCalledWith(2, 'task-2');
      expect(tasksRepository.findOne).toHaveBeenCalledTimes(2);
    });

    it('should call findOne only once per duplicated task id', async () => {
      const histories = [
        { taskId: 'task-1' },
        { taskId: 'task-1' },
        { taskId: 'task-2' },
        { taskId: 'task-2' },
      ];

      const task1: Task = {
        id: 'task-1',
        title: 'Task 1',
        description: 'Description 1',
        status: TaskStatus.TODO,
      };

      const task2: Task = {
        id: 'task-2',
        title: 'Task 2',
        description: 'Description 2',
        status: TaskStatus.IN_PROGRESS,
      };

      jest
        .spyOn(tasksHistoriesRepository, 'findMany')
        .mockResolvedValueOnce(histories as any);
      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(task1)
        .mockResolvedValueOnce(task2);

      const result = await service.execute();

      expect(result).toEqual([task1, task2]);
      expect(tasksRepository.findOne).toHaveBeenCalledTimes(2);
      expect(tasksRepository.findOne).toHaveBeenCalledWith('task-1');
      expect(tasksRepository.findOne).toHaveBeenCalledWith('task-2');
    });

    it('should throw an error when tasks history repository fails', async () => {
      const error = new Error('Database history error');
      jest
        .spyOn(tasksHistoriesRepository, 'findMany')
        .mockRejectedValueOnce(error);

      await expect(service.execute()).rejects.toThrow('Database history error');
      expect(tasksRepository.findOne).not.toHaveBeenCalled();
    });

    it('should throw an error when task repository findOne fails', async () => {
      const histories = [{ taskId: 'task-1' }];
      const error = new Error('Task fetch error');

      jest
        .spyOn(tasksHistoriesRepository, 'findMany')
        .mockResolvedValueOnce(histories as any);
      jest.spyOn(tasksRepository, 'findOne').mockRejectedValueOnce(error);

      await expect(service.execute()).rejects.toThrow('Task fetch error');
      expect(tasksRepository.findOne).toHaveBeenCalledWith('task-1');
    });
  });
});
