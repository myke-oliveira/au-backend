import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { CreateTasksUseCaseService } from '../create-tasks-use-case/create-tasks-use-case.service';
import { GetKanbanUseCaseService } from '../get-kanban-use-case/get-kanban-use-case.service';
import { GetTasksDashboardUseCaseService } from '../get-tasks-dashboard-use-case/get-tasks-dashboard-use-case.service';
import { TasksController } from './tasks.controller';

describe('TasksController', () => {
  let controller: TasksController;
  let createTasksUseCaseService: CreateTasksUseCaseService;
  let getKanbanUseCaseService: GetKanbanUseCaseService;
  let getTasksDashboardUseCaseService: GetTasksDashboardUseCaseService;

  beforeEach(async () => {
    const mockCreateTasksUseCaseService = {
      execute: jest.fn(),
    };

    const mockGetKanbanUseCaseService = {
      execute: jest.fn(),
    };

    const mockGetTasksDashboardUseCaseService = {
      execute: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [
        {
          provide: CreateTasksUseCaseService,
          useValue: mockCreateTasksUseCaseService,
        },
        {
          provide: GetKanbanUseCaseService,
          useValue: mockGetKanbanUseCaseService,
        },
        {
          provide: GetTasksDashboardUseCaseService,
          useValue: mockGetTasksDashboardUseCaseService,
        },
      ],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    createTasksUseCaseService = module.get<CreateTasksUseCaseService>(CreateTasksUseCaseService);
    getKanbanUseCaseService = module.get<GetKanbanUseCaseService>(GetKanbanUseCaseService);
    getTasksDashboardUseCaseService = module.get<GetTasksDashboardUseCaseService>(GetTasksDashboardUseCaseService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
    expect(createTasksUseCaseService).toBeDefined();
    expect(getKanbanUseCaseService).toBeDefined();
    expect(getTasksDashboardUseCaseService).toBeDefined();
  });

  describe('createTask', () => {
    it('should call createTasksUseCaseService.execute with title and description', async () => {
      const input = { title: 'Test Task', description: 'Test Description' };
      jest.spyOn(createTasksUseCaseService, 'execute').mockResolvedValueOnce({
        id: '1',
        title: input.title,
        description: input.description,
        status: 'todo',
      });

      await controller.createTask(input);

      expect(createTasksUseCaseService.execute).toHaveBeenCalledWith(input);
    });
  });

  describe('getKanbanBoard', () => {
    it('should call getKanbanUseCaseService.execute', async () => {
      const mockKanbanBoard = { todo: [], 'in-progress': [], done: [] };
      jest.spyOn(getKanbanUseCaseService, 'execute').mockResolvedValueOnce(mockKanbanBoard);

      await controller.getKanbanBoard();

      expect(getKanbanUseCaseService.execute).toHaveBeenCalled();
    });

    it('should return the kanban board data', async () => {
      const mockKanbanBoard = {
        todo: [{ id: '1', title: 'Task 1', description: 'Desc 1', status: 'todo' }],
        'in-progress': [],
        done: [],
      };
      jest.spyOn(getKanbanUseCaseService, 'execute').mockResolvedValueOnce(mockKanbanBoard);

      const result = await controller.getKanbanBoard();

      expect(result).toEqual(mockKanbanBoard);
    });
  });

  describe('getDashboard', () => {
    it('should call getTasksDashboardUseCaseService.execute', async () => {
      const mockDashboard = {
        total: 0,
        todo: 0,
        'in-progress': 0,
        done: 0,
        concludedPercentage: 0,
      };
      jest.spyOn(getTasksDashboardUseCaseService, 'execute').mockResolvedValueOnce(mockDashboard);

      await controller.getDashboard();

      expect(getTasksDashboardUseCaseService.execute).toHaveBeenCalled();
    });

    it('should return the dashboard data', async () => {
      const mockDashboard = {
        total: 5,
        todo: 2,
        'in-progress': 2,
        done: 1,
        concludedPercentage: 20,
      };
      jest.spyOn(getTasksDashboardUseCaseService, 'execute').mockResolvedValueOnce(mockDashboard);

      const result = await controller.getDashboard();

      expect(result).toEqual(mockDashboard);
    });
  });
});
