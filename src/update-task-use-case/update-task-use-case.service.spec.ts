import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { TasksRepository } from '../repositories/tasks-repository';
import { Task } from '../tasks/task';
import { UpdateTaskUseCaseService } from './update-task-use-case.service';

describe('UpdateTaskUseCaseService', () => {
  let service: UpdateTaskUseCaseService;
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
        UpdateTaskUseCaseService,
        {
          provide: TasksRepository,
          useValue: mockTasksRepository,
        },
      ],
    }).compile();

    service = module.get<UpdateTaskUseCaseService>(UpdateTaskUseCaseService);
    tasksRepository = module.get<TasksRepository>(TasksRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(tasksRepository).toBeDefined();
    expect(service.execute).toBeDefined();
    expect(typeof service.execute).toBe('function');
  });

  describe('execute', () => {
    it('should update a task with all new values', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Old Task',
        description: 'Old Description',
        status: 'todo',
      };

      const updateInput = {
        id: '123',
        title: 'New Task',
        description: 'New Description',
        status: 'in-progress' as const,
      };

      const updatedTask: Task = {
        id: '123',
        title: 'New Task',
        description: 'New Description',
        status: 'in-progress',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute(updateInput);

      expect(result).toEqual(updatedTask);
      expect(result.title).toBe('New Task');
      expect(result.description).toBe('New Description');
      expect(result.status).toBe('in-progress');
    });

    it('should update only the title while preserving other fields', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Old Task',
        description: 'Original Description',
        status: 'todo',
      };

      const updateInput = {
        id: '123',
        title: 'New Task',
      };

      const updatedTask: Task = {
        id: '123',
        title: 'New Task',
        description: 'Original Description',
        status: 'todo',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute(updateInput);

      expect(result.title).toBe('New Task');
      expect(result.description).toBe('Original Description');
      expect(result.status).toBe('todo');
    });

    it('should update only the description while preserving other fields', async () => {
      const existingTask: Task = {
        id: '456',
        title: 'Original Task',
        description: 'Old Description',
        status: 'done',
      };

      const updateInput = {
        id: '456',
        description: 'New Description',
      };

      const updatedTask: Task = {
        id: '456',
        title: 'Original Task',
        description: 'New Description',
        status: 'done',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute(updateInput);

      expect(result.title).toBe('Original Task');
      expect(result.description).toBe('New Description');
      expect(result.status).toBe('done');
    });

    it('should update only the status while preserving other fields', async () => {
      const existingTask: Task = {
        id: '789',
        title: 'Task',
        description: 'Description',
        status: 'todo',
      };

      const updateInput = {
        id: '789',
        status: 'in-progress' as const,
      };

      const updatedTask: Task = {
        id: '789',
        title: 'Task',
        description: 'Description',
        status: 'in-progress',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute(updateInput);

      expect(result.title).toBe('Task');
      expect(result.description).toBe('Description');
      expect(result.status).toBe('in-progress');
    });

    it('should throw an error when task is not found', async () => {
      const updateInput = {
        id: '999',
        title: 'New Title',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(undefined);

      await expect(service.execute(updateInput)).rejects.toThrow('Task not found');
    });

    it('should call findOne with the task id', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: 'todo',
      };

      const updateInput = {
        id: '123',
        title: 'New Title',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(existingTask);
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
        status: 'todo',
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
        status: 'todo',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      await service.execute(updateInput);

      expect(tasksRepository.update).toHaveBeenCalledWith(
        '123',
        expect.objectContaining({
          title: 'New',
          description: 'New Desc',
          status: 'todo',
        })
      );
    });

    it('should handle multiple consecutive updates', async () => {
      const existingTask1: Task = {
        id: '1',
        title: 'Task 1',
        description: 'Desc 1',
        status: 'todo',
      };

      const existingTask2: Task = {
        id: '2',
        title: 'Task 2',
        description: 'Desc 2',
        status: 'in-progress',
      };

      const updatedTask1: Task = {
        id: '1',
        title: 'Updated Task 1',
        description: 'Desc 1',
        status: 'todo',
      };

      const updatedTask2: Task = {
        id: '2',
        title: 'Task 2',
        description: 'Updated Desc 2',
        status: 'in-progress',
      };

      jest.spyOn(tasksRepository, 'findOne')
        .mockResolvedValueOnce(existingTask1)
        .mockResolvedValueOnce(existingTask2);

      jest.spyOn(tasksRepository, 'update')
        .mockResolvedValueOnce(updatedTask1)
        .mockResolvedValueOnce(updatedTask2);

      const result1 = await service.execute({ id: '1', title: 'Updated Task 1' });
      const result2 = await service.execute({ id: '2', description: 'Updated Desc 2' });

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
        status: 'todo',
      };

      const updateInput = {
        id: '123',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(existingTask);

      await service.execute(updateInput);

      expect(tasksRepository.update).toHaveBeenCalledWith(
        '123',
        expect.objectContaining({
          title: 'Task',
          description: 'Description',
          status: 'todo',
        })
      );
    });

    it('should return the updated task from repository', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Old',
        description: 'Old',
        status: 'todo',
      };

      const updatedTask: Task = {
        id: '123',
        title: 'New',
        description: 'New',
        status: 'done',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute({
        id: '123',
        title: 'New',
        description: 'New',
        status: 'done',
      });

      expect(result).toEqual(updatedTask);
      expect(result.id).toBe('123');
    });

    it('should handle status transitions correctly', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: 'todo',
      };

      const updatedTask: Task = {
        id: '123',
        title: 'Task',
        description: 'Description',
        status: 'done',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockResolvedValueOnce(updatedTask);

      const result = await service.execute({
        id: '123',
        status: 'done' as const,
      });

      expect(result.status).toBe('done');
    });

    it('should not include id in the update object passed to repository', async () => {
      const existingTask: Task = {
        id: '123',
        title: 'Old',
        description: 'Old',
        status: 'todo',
      };

      const updatedTask: Task = {
        ...existingTask,
        title: 'New',
      };

      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(existingTask);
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
        status: 'todo',
      };

      const updateError = new Error('Database update error');
      jest.spyOn(tasksRepository, 'findOne').mockResolvedValueOnce(existingTask);
      jest.spyOn(tasksRepository, 'update').mockRejectedValueOnce(updateError);

      await expect(
        service.execute({
          id: '123',
          title: 'New Title',
        })
      ).rejects.toThrow('Database update error');
    });
  });
});
