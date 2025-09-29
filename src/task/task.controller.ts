import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { TaskService } from './task.service';
import { Task, Prisma } from '@prisma/client';

@Controller('tasks')
export class TaskController {
  constructor(private taskService: TaskService) {}

  @Get()
  async getAllTask() {
    return await this.taskService.findAll();
  }

  @Post()
  async createTask(@Body() data: Prisma.TaskCreateInput) {
    return await this.taskService.create(data);
  }

  @Get(':id')
  async getTaskById(@Param('id') id: number) {
    return await this.taskService.findOne(id);
  }

  @Delete(':id')
  async deleteTaskById(@Param('id') id: number) {
    return await this.taskService.delete(id);
  }
}
