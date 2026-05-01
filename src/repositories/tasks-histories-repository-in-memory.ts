import { TasksHistoriesRepository } from "./tasks-histories-repositoy";

export class TasksHistoriesRepositoryInMemory implements TasksHistoriesRepository {
    private taskHistories: any[] = [];

    async create(taskHistory: any): Promise<any> {
        this.taskHistories.push(taskHistory);
        return taskHistory;
    }

    async findOne(id: string): Promise<any | undefined> {
        return this.taskHistories.find(th => th.id === id);
    }

    async findMany(filter: any): Promise<any[]> {
        return this.taskHistories.filter(th => {
            for (const key in filter) {
                if (th[key] !== filter[key]) {
                    return false;
                }
            }
            return true;
        });
    }

    async update(id: string, taskHistory: Partial<any>): Promise<any> {
        const index = this.taskHistories.findIndex(th => th.id === id);
        if (index === -1) {
            throw new Error('Task history not found');
        }
        this.taskHistories[index] = { ...this.taskHistories[index], ...taskHistory };
        return this.taskHistories[index];
    }

    async delete(id: string): Promise<void> {
        this.taskHistories = this.taskHistories.filter(th => th.id !== id);
    }
}