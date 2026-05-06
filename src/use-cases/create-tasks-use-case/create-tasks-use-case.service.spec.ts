import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { Task } from '../../entities/task';
import { TaskStatus } from '../../entities/task-status';
import { TasksRepository } from '../../repositories/tasks-repository';
import { CreateTasksUseCaseService } from './create-tasks-use-case.service';

describe('CreateTasksUseCaseService', () => {
  let service: CreateTasksUseCaseService;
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
        CreateTasksUseCaseService,
        {
          provide: TasksRepository,
          useValue: mockTasksRepository,
        },
      ],
    }).compile();

    service = module.get<CreateTasksUseCaseService>(CreateTasksUseCaseService);
    tasksRepository = module.get<TasksRepository>(TasksRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(tasksRepository).toBeDefined();
    expect(service.execute).toBeDefined();
    expect(typeof service.execute).toBe('function');
  });

  describe('execute', () => {
    it('should create a task with the provided title and description', async () => {
      const input = {
        title: 'Test Task',
        description: 'Test Description',
      };

      const mockTask: Task = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        title: input.title,
        description: input.description,
        status: TaskStatus.TODO,
      };

      jest.spyOn(tasksRepository, 'create').mockResolvedValueOnce(mockTask);

      const result = await service.execute(input);

      expect(result).toEqual(mockTask);
      expect(result.title).toBe(input.title);
      expect(result.description).toBe(input.description);
    });

    it('should call tasksRepository.create with a Task instance', async () => {
      const input = {
        title: 'New Task',
        description: 'New Description',
      };

      const mockTask: Task = {
        id: '123e4567-e89b-12d3-a456-426614174001',
        title: input.title,
        description: input.description,
        status: TaskStatus.TODO,
      };

      jest.spyOn(tasksRepository, 'create').mockResolvedValueOnce(mockTask);

      await service.execute(input);

      expect(tasksRepository.create).toHaveBeenCalledTimes(1);
      expect(tasksRepository.create).toHaveBeenCalledWith(expect.any(Task));
    });

    it('should return a task with an id after creation', async () => {
      const input = {
        title: 'Task with ID',
        description: 'Should have ID',
      };

      const mockTask: Task = {
        id: '123e4567-e89b-12d3-a456-426614174002',
        title: input.title,
        description: input.description,
        status: TaskStatus.TODO,
      };

      jest.spyOn(tasksRepository, 'create').mockResolvedValueOnce(mockTask);

      const result = await service.execute(input);

      expect(result.id).toBeDefined();
      expect(typeof result.id).toBe('string');
    });

    it('should return a task with status "TODO"', async () => {
      const input = {
        title: 'Status Test',
        description: 'Check status',
      };

      const mockTask: Task = {
        id: '123e4567-e89b-12d3-a456-426614174003',
        title: input.title,
        description: input.description,
        status: TaskStatus.TODO,
      };

      jest.spyOn(tasksRepository, 'create').mockResolvedValueOnce(mockTask);

      const result = await service.execute(input);

      expect(result.status).toBe(TaskStatus.TODO);
    });

    it('should throw an error if tasksRepository.create fails', async () => {
      const input = {
        title: 'Error Task',
        description: 'Should fail',
      };

      const error = new Error('Database error');
      jest.spyOn(tasksRepository, 'create').mockRejectedValueOnce(error);

      await expect(service.execute(input)).rejects.toThrow('Database error');
    });

    it('should pass the task with correct properties to the repository', async () => {
      const input = {
        title: 'Property Test',
        description: 'Check properties',
      };

      const mockTask: Task = {
        id: '123e4567-e89b-12d3-a456-426614174004',
        title: input.title,
        description: input.description,
        status: TaskStatus.TODO,
      };

      jest.spyOn(tasksRepository, 'create').mockResolvedValueOnce(mockTask);

      await service.execute(input);

      const callArg = (tasksRepository.create as any).mock.calls[0][0];
      expect(callArg.title).toBe(input.title);
      expect(callArg.description).toBe(input.description);
      expect(callArg.status).toBe(TaskStatus.TODO);
    });

    it('should handle multiple consecutive task creations', async () => {
      const input1 = {
        title: 'First Task',
        description: 'First Description',
      };

      const input2 = {
        title: 'Second Task',
        description: 'Second Description',
      };

      const mockTask1: Task = {
        id: '123e4567-e89b-12d3-a456-426614174005',
        title: input1.title,
        description: input1.description,
        status: TaskStatus.TODO,
      };

      const mockTask2: Task = {
        id: '123e4567-e89b-12d3-a456-426614174006',
        title: input2.title,
        description: input2.description,
        status: TaskStatus.TODO,
      };

      jest
        .spyOn(tasksRepository, 'create')
        .mockResolvedValueOnce(mockTask1)
        .mockResolvedValueOnce(mockTask2);

      const result1 = await service.execute(input1);
      const result2 = await service.execute(input2);

      expect(result1.title).toBe(input1.title);
      expect(result2.title).toBe(input2.title);
      expect(tasksRepository.create).toHaveBeenCalledTimes(2);
    });

    it('should create a task without id and status parameters', async () => {
      const input = {
        title: 'Task without ID',
        description: 'Description without ID',
      };

      const mockTask: Task = {
        id: '123e4567-e89b-12d3-a456-426614174007',
        title: input.title,
        description: input.description,
        status: TaskStatus.TODO,
      };

      jest.spyOn(tasksRepository, 'create').mockResolvedValueOnce(mockTask);

      const result = await service.execute(input);

      expect(result).toEqual(mockTask);
      expect(result.id).toBeDefined();
      expect(result.status).toBe(TaskStatus.TODO);
    });
  });
});
