import { Injectable } from "@nestjs/common";
import { PrismaClient } from "../generated/prisma/client";
import { TaskHistory } from "../tasks/task-history";
import { TasksHistoriesRepository } from "./tasks-histories-repositoy";

@Injectable()
export class TasksHistoriesRepositoryPrisma implements TasksHistoriesRepository {

  constructor(private readonly prismaService: PrismaClient) { }

  async create(taskHistory: TaskHistory): Promise<TaskHistory> {
    console.log(this.prismaService)
    return this.prismaService.taskHistory.create({ data: taskHistory as any }) as unknown as TaskHistory;
  }

  async findOne(id: string): Promise<TaskHistory | undefined> {
    return (await this.prismaService.taskHistory.findUnique({ where: { id } })) as unknown as TaskHistory;
  }

  async findMany(filter: any): Promise<TaskHistory[]> {
    return (await this.prismaService.taskHistory.findMany({ where: filter })) as unknown as TaskHistory[];
  }

  async update(id: string, taskHistory: Partial<TaskHistory>): Promise<TaskHistory> {
    return (await this.prismaService.taskHistory.update({ where: { id }, data: taskHistory as any })) as unknown as TaskHistory;
  }

  async delete(id: string): Promise<void> {
    this.prismaService.taskHistory.delete({ where: { id } });
  }

}