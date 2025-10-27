import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { Task } from './task.schema';
import { CreateTaskDto } from './dto/createTask.dto';
import { InjectModel } from '@nestjs/mongoose';
import { v4 as uuid } from 'uuid';
import { UpdateTaskDto } from './dto/updateTask.dto';
@Injectable()
export class TaskService {
    constructor(@InjectModel(Task.name) private taskModel:Model<Task>){
    }
    async createTask(createTaskDto:CreateTaskDto){
        try{
            return await this.taskModel.create({
                id:uuid(),
                ...createTaskDto,
            });
        }catch(error){
            throw new NotFoundException(`Error creating task: ${error}`);
        }
    }
    async getAllTask():Promise<Task[]>{
        try{
            return await this.taskModel.find();
        }catch(error){
            throw new NotFoundException(`Error fetching tasks: ${error}`);
        }
    }
    async getTaskById(id:string):Promise<Task>{
        try{
        const task= await this.taskModel.findOne({id:id});
            if(!task){
                throw new NotFoundException(`task with ${id} was not found !`);
            }
            return task;
        }catch(error){
            throw new NotFoundException(`Error fetching task: ${error}`);
        }
    }
    async deleteTaskById(id:string){
        try{
            await this.taskModel.findOneAndDelete({id:id});
        }catch(error){
            throw new NotFoundException(`Error deleting task: ${error}`);
        }
    }
    async updateTaskById(id:string,updateTaskDto:UpdateTaskDto){
        try{
            const updatedTask =await this.taskModel.findOneAndUpdate({id:id},{$set:updateTaskDto},{new:true,runValidators:true});
            if(!updatedTask){
                throw new NotFoundException(`task with ${id} was not found !`);
            }
            return updatedTask;
        }catch(error){
            throw new NotFoundException(`Error updating task: ${error}`);
        }
    }
}
