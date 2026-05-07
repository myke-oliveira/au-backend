import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { Task } from '../../entities/task';
import { TaskStatus } from '../../entities/task-status';
import { TasksHistoriesRepository } from '../../repositories/tasks-histories-repositoy';
import { TasksRepository } from '../../repositories/tasks-repository';
import { ChangeTaskStatusUseCaseService } from './change-task-status-use-case.service';

describe('ChangeTaskStatusUseCaseService', () => {
  let service: ChangeTaskStatusUseCaseService;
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
        ChangeTaskStatusUseCaseService,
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

    service = module.get<ChangeTaskStatusUseCaseService>(
      ChangeTaskStatusUseCaseService,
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
    it('should update a task with all new values', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Old Task',
        description: 'Old Description',
        status: TaskStatus.TODO,
      };

      const updateInput = {
        id: '123',
        title: 'New Task',
        description: 'New Description',
        status: TaskStatus.IN_PROGRESS,
      };

      const updatedTask: Task = {
        id: '123',
        title: 'New Task',
        description: 'New Description',
        status: TaskStatus.IN_PROGRESS,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute(updateInput);

      expect(result).toEqual(updatedTask);
      expect(result.title).toBe('New Task');
      expect(result.description).toBe('New Description');
      expect(result.status).toBe(TaskStatus.IN_PROGRESS);
    });

    it('should update only the title while preserving other fields', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Old Task',
        description: 'Original Description',
        status: TaskStatus.TODO,
      };

      const updateInput = {
        id: '123',
        title: 'New Task',
      };

      const updatedTask: Task = {
        id: '123',
        title: 'New Task',
        description: 'Original Description',
        status: TaskStatus.TODO,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute(updateInput);

      expect(result.title).toBe('New Task');
      expect(result.description).toBe('Original Description');
      expect(result.status).toBe(TaskStatus.TODO);
    });

    it('should update only the description while preserving other fields', async () => {
      const existingTask: Task = {
        id: '456',
        title: 'Original Task',
        description: 'Old Description',
        status: TaskStatus.DONE,
      };

      const updateInput = {
        id: '456',
        description: 'New Description',
      };

      const updatedTask: Task = {
        id: '456',
        title: 'Original Task',
        description: 'New Description',
        status: TaskStatus.DONE,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute(updateInput);

      expect(result.title).toBe('Original Task');
      expect(result.description).toBe('New Description');
      expect(result.status).toBe(TaskStatus.DONE);
    });

    it('should update only the status while preserving other fields', async () => {
      const existingTask: Task = {
        id: '789',
        title: 'Task',
        description: 'Description',
        status: TaskStatus.TODO,
      };

      const updateInput = {
        id: '789',
        status: TaskStatus.IN_PROGRESS,
      };

      const updatedTask: Task = {
        id: '789',
        title: 'Task',
        description: 'Description',
        status: TaskStatus.IN_PROGRESS,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute(updateInput);

      expect(result.title).toBe('Task');
      expect(result.description).toBe('Description');
      expect(result.status).toBe(TaskStatus.IN_PROGRESS);
    });

    it('should throw an error when task is not found', async () => {
      const updateInput = {
        id: '999',
        title: 'New Title',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(undefined);

      await expect(service.execute(updateInput)).rejects.toThrow(
        'Task not found',
      );
    });

    it('should throw an error when status is invalid', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: TaskStatus.TODO,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);

      await expect(
        service.execute({
          id: '123',
          status: 'INVALID_STATUS' as any,
        }),
      ).rejects.toThrow('Invalid task status');
    });

    it('should call findOne with the task id', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: TaskStatus.TODO,
      };

      const updateInput = {
        id: '123',
        title: 'New Title',
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(existingTask);

      await service.execute(updateInput);

      expect(tasksRepository.findOne).toHaveBeenCalledWith('123');
      expect(tasksRepository.findOne).toHaveBeenCalledTimes(1);
    });

    it('should call update with the task id and partial update object', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Old',
        description: 'Old Desc',
        status: TaskStatus.TODO,
      };

      const updateInput = {
        id: '123',
        title: 'New',
        description: 'New Desc',
      };

      const updatedTask: Task = {
        id: '123',
        title: 'New',
        description: 'New Desc',
        status: TaskStatus.TODO,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      await service.execute(updateInput);

      expect(tasksRepository.update).toHaveBeenCalledWith(
        '123',
        expect.objectContaining({
          status: TaskStatus.TODO,
        }),
      );
    });

    it('should handle multiple consecutive updates', async () => {
      const existingTask1: Task = {
        id: '1',
        title: 'Task 1',
        description: 'Desc 1',
        status: TaskStatus.TODO,
      };

      const existingTask2: Task = {
        id: '2',
        title: 'Task 2',
        description: 'Desc 2',
        status: TaskStatus.IN_PROGRESS,
      };

      const updatedTask1: Task = {
        id: '1',
        title: 'Updated Task 1',
        description: 'Desc 1',
        status: TaskStatus.TODO,
      };

      const updatedTask2: Task = {
        id: '2',
        title: 'Task 2',
        description: 'Updated Desc 2',
        status: TaskStatus.IN_PROGRESS,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask1)
        .mockResolvedValueOnce(existingTask2);

      jest
        .spyOn(tasksRepository, 'update')
        .mockResolvedValueOnce(updatedTask1)
        .mockResolvedValueOnce(updatedTask2);

      const result1 = await service.execute({
        id: '1',
        title: 'Updated Task 1',
      });
      const result2 = await service.execute({
        id: '2',
        description: 'Updated Desc 2',
      });

      expect(result1.title).toBe('Updated Task 1');
      expect(result2.description).toBe('Updated Desc 2');
      expect(tasksRepository.findOne).toHaveBeenCalledTimes(2);
      expect(tasksRepository.update).toHaveBeenCalledTimes(2);
    });

    it('should handle empty update object (only id)', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: TaskStatus.TODO,
      };

      const updateInput = {
        id: '123',
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(existingTask);

      await service.execute(updateInput);

      expect(tasksRepository.update).toHaveBeenCalledWith(
        '123',
        expect.objectContaining({
          status: TaskStatus.TODO,
        }),
      );
    });

    it('should return the updated task from repository', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Old',
        description: 'Old',
        status: TaskStatus.TODO,
      };

      const updatedTask: Task = {
        id: '123',
        title: 'New',
        description: 'New',
        status: TaskStatus.DONE,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute({
        id: '123',
        title: 'New',
        description: 'New',
        status: TaskStatus.DONE,
      });

      expect(result).toEqual(updatedTask);
      expect(result.id).toBe('123');
    });

    it('should handle status transitions correctly', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: TaskStatus.TODO,
      };

      const updatedTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: TaskStatus.DONE,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute({
        id: '123',
        status: TaskStatus.DONE,
      });

      expect(result.status).toBe('DONE');
    });

    it('should create task history with default comment when status changes', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: TaskStatus.TODO,
      };

      const updatedTask: Task = {
        ...existingTask,
        status: TaskStatus.DONE,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);
      jest
        .spyOn(tasksHistoriesRepository, 'create')
        .mockResolvedValueOnce({} as any);

      await service.execute({
        id: '123',
        status: TaskStatus.DONE,
      });

      expect(tasksHistoriesRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          taskId: '123',
          fromStatus: TaskStatus.TODO,
          toStatus: TaskStatus.DONE,
          comment: 'Status changed from TODO to DONE',
          createdAt: expect.any(Date),
        }),
      );
    });

    it('should create task history using provided comment when status changes', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: TaskStatus.TODO,
      };

      const updatedTask: Task = {
        ...existingTask,
        status: TaskStatus.IN_PROGRESS,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);
      jest
        .spyOn(tasksHistoriesRepository, 'create')
        .mockResolvedValueOnce({} as any);

      await service.execute({
        id: '123',
        status: TaskStatus.IN_PROGRESS,
        comment: 'Manual transition',
      });

      expect(tasksHistoriesRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          comment: 'Manual transition',
        }),
      );
    });

    it('should not create task history when status remains unchanged', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: TaskStatus.TODO,
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(existingTask);

      await service.execute({
        id: '123',
        status: TaskStatus.TODO,
      });

      expect(tasksHistoriesRepository.create).not.toHaveBeenCalled();
    });

    it('should not include id in the update object passed to repository', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Old',
        description: 'Old',
        status: TaskStatus.TODO,
      };

      const updatedTask: Task = {
        ...existingTask,
        title: 'New',
      };

      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      await service.execute({
        id: '123',
        title: 'New',
      });

      const updateCall = (tasksRepository.update as any).mock.calls[0];
      expect(updateCall[1]).not.toHaveProperty('id');
    });

    it('should handle repository update error', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: TaskStatus.TODO,
      };

      const updateError = new Error('Database update error');
      jest
        .spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockRejectedValueOnce(updateError);

      await expect(
        service.execute({
          id: '123',
          title: 'New Title',
        }),
      ).rejects.toThrow('Database update error');
    });
  });
});
