import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateTaskDto } from './dto/createTask.dto';
import { TaskService } from './task.service';
import { Task } from './task.schema';
import { UpdateTaskDto } from './dto/updateTask.dto';

@Controller('task')
export class TaskController {
  constructor(private taskService: TaskService) {}
  @Get()
  async getAllTask(): Promise<Task[]> {
    return await this.taskService.getAllTask();
  }
  @Get(':id')
  async getTaskById(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<Task> {
    return await this.taskService.getTaskById(id);
  }
  @Post()
  async createTask(@Body() createTaskDto: CreateTaskDto) {
    return await this.taskService.createTask(createTaskDto);
  }
  @Delete(':id')
  async deleteTaskById(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<string> {
    await this.taskService.deleteTaskById(id);
    return 'task deleted';
  }
  @Patch(':id')
  async updateTaskById(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateTaskDto: UpdateTaskDto,
  ) {
    return await this.taskService.updateTaskById(id, updateTaskDto);
  }
}
