import { Injectable } from "@nestjs/common";
import { PrismaClient } from "../generated/prisma/client";
import { Task } from "../tasks/task";
import { TasksRepository } from "./tasks-repository";

@Injectable()
export class TasksRepositoryPrisma implements TasksRepository {

  constructor(private readonly prismaService: PrismaClient) { }
  async create(task: Task): Promise<Task> {
    console.log("Creating task", task);
    return (await this.prismaService.task.create({ data: task as any })) as unknown as Task;
  }

  async findOne(id: string): Promise<Task | undefined> {
    return (await this.prismaService.task.findUnique({ where: { id } })) as unknown as Task;
  }

  async findMany(filter: any): Promise<Task[]> {
    console.log("filter", filter);
    return (await this.prismaService.task.findMany({ where: filter })) as unknown as Task[];
  }

  async update(id: string, task: Partial<Task>): Promise<Task> {
    return (await this.prismaService.task.update({ where: { id }, data: task as any })) as unknown as Task;
  }

  async delete(id: string): Promise<void> {
    this.prismaService.task.delete({ where: { id } });
  }

}