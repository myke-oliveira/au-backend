import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { TaskStatus } from '../entities/task-status';
import { ChangeTaskStatusUseCaseService } from '../use-cases/change-task-status-use-case/change-task-status-use-case.service';
import { CreateTasksUseCaseService } from '../use-cases/create-tasks-use-case/create-tasks-use-case.service';
import { GetKanbanUseCaseService } from '../use-cases/get-kanban-use-case/get-kanban-use-case.service';
import { GetTasksDashboardUseCaseService } from '../use-cases/get-tasks-dashboard-use-case/get-tasks-dashboard-use-case.service';
import { ShowTaskHistoryUseCaseService } from '../use-cases/show-task-history-use-case/show-task-history-use-case.service';
import { TasksController } from './tasks.controller';

describe('TasksController', () => {
  let controller: TasksController;
  let createTasksUseCaseService: CreateTasksUseCaseService;
  let getKanbanUseCaseService: GetKanbanUseCaseService;
  let getTasksDashboardUseCaseService: GetTasksDashboardUseCaseService;
  let changeTaskStatusUseCaseService: ChangeTaskStatusUseCaseService;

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

    const mockChangeTaskStatusUseCaseService = {
      execute: jest.fn(),
    };

    const mockShowTaskHistoryUseCaseService = {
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
        {
          provide: ChangeTaskStatusUseCaseService,
          useValue: mockChangeTaskStatusUseCaseService,
        },
        {
          provide: ShowTaskHistoryUseCaseService,
          useValue: mockShowTaskHistoryUseCaseService,
        }
      ],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    createTasksUseCaseService = module.get<CreateTasksUseCaseService>(
      CreateTasksUseCaseService,
    );
    getKanbanUseCaseService = module.get<GetKanbanUseCaseService>(
      GetKanbanUseCaseService,
    );
    getTasksDashboardUseCaseService =
      module.get<GetTasksDashboardUseCaseService>(
        GetTasksDashboardUseCaseService,
      );
    changeTaskStatusUseCaseService = module.get<ChangeTaskStatusUseCaseService>(
      ChangeTaskStatusUseCaseService,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
    expect(createTasksUseCaseService).toBeDefined();
    expect(getKanbanUseCaseService).toBeDefined();
    expect(getTasksDashboardUseCaseService).toBeDefined();
    expect(changeTaskStatusUseCaseService).toBeDefined();
  });

  describe('createTask', () => {
    it('should call createTasksUseCaseService.execute with title and description', async () => {
      const input = { title: 'Test Task', description: 'Test Description' };
      jest.spyOn(createTasksUseCaseService, 'execute').mockResolvedValueOnce({
        id: '1',
        title: input.title,
        description: input.description,
        status: TaskStatus.TODO,
      });

      await controller.createTask(input);

      expect(createTasksUseCaseService.execute).toHaveBeenCalledWith(input);
    });
  });

  describe('getKanbanBoard', () => {
    it('should call getKanbanUseCaseService.execute', async () => {
      const mockKanbanBoard = { TODO: [], 'IN_PROGRESS': [], DONE: [] };
      jest
        .spyOn(getKanbanUseCaseService, 'execute')
        .mockResolvedValueOnce(mockKanbanBoard);

      await controller.getKanbanBoard();

      expect(getKanbanUseCaseService.execute).toHaveBeenCalled();
    });

    it('should return the kanban board data', async () => {
      const mockKanbanBoard = {
        TODO: [
          { id: '1', title: 'Task 1', description: 'Desc 1', status: 'TODO' },
        ],
        'IN_PROGRESS': [],
        DONE: [],
      };
      jest
        .spyOn(getKanbanUseCaseService, 'execute')
        .mockResolvedValueOnce(mockKanbanBoard);

      const result = await controller.getKanbanBoard();

      expect(result).toEqual(mockKanbanBoard);
    });
  });

  describe('getDashboard', () => {
    it('should call getTasksDashboardUseCaseService.execute', async () => {
      const mockDashboard = {
        total: 0,
        TODO: 0,
        'IN_PROGRESS': 0,
        DONE: 0,
        concludedPercentage: 0,
      };
      jest
        .spyOn(getTasksDashboardUseCaseService, 'execute')
        .mockResolvedValueOnce(mockDashboard);

      await controller.getDashboard();

      expect(getTasksDashboardUseCaseService.execute).toHaveBeenCalled();
    });

    it('should return the dashboard data', async () => {
      const mockDashboard = {
        total: 5,
        TODO: 2,
        'IN_PROGRESS': 2,
        DONE: 1,
        concludedPercentage: 20,
      };
      jest
        .spyOn(getTasksDashboardUseCaseService, 'execute')
        .mockResolvedValueOnce(mockDashboard);

      const result = await controller.getDashboard();

      expect(result).toEqual(mockDashboard);
    });
  });

  describe('updateTask', () => {
    it('should call changeTaskStatusUseCaseService.execute with id, title, description, and status', async () => {
      const id = '123';
      const input = {
        title: 'Updated Task',
        description: 'Updated Description',
        status: TaskStatus.IN_PROGRESS,
      };
      const updatedTask = {
        id,
        title: input.title,
        description: input.description,
        status: input.status,
      };

      jest
        .spyOn(changeTaskStatusUseCaseService, 'execute')
        .mockResolvedValueOnce(updatedTask);

      await controller.updateTask(id, input);

      expect(changeTaskStatusUseCaseService.execute).toHaveBeenCalledWith({
        id,
        title: input.title,
        description: input.description,
        status: input.status,
      });
    });

    it('should return the updated task data', async () => {
      const id = '123';
      const input = {
        title: 'Updated Task',
        description: 'Updated Description',
      };
      const updatedTask = {
        id,
        title: input.title,
        description: input.description,
        status: TaskStatus.TODO,
      };

      jest
        .spyOn(changeTaskStatusUseCaseService, 'execute')
        .mockResolvedValueOnce(updatedTask);

      const result = await controller.updateTask(id, input);

      expect(result).toEqual(updatedTask);
    });

    it('should handle partial updates', async () => {
      const id = '456';
      const input = { title: 'New Title' };
      const updatedTask = {
        id,
        title: 'New Title',
        description: 'Original Description',
        status: TaskStatus.DONE,
      };

      jest
        .spyOn(changeTaskStatusUseCaseService, 'execute')
        .mockResolvedValueOnce(updatedTask);

      await controller.updateTask(id, input);

      expect(changeTaskStatusUseCaseService.execute).toHaveBeenCalledWith({
        id,
        title: 'New Title',
        description: undefined,
        status: undefined,
      });
    });
  });
});
