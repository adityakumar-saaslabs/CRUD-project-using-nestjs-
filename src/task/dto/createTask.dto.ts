import { IsEnum, IsNotEmpty, IsString } from "class-validator";
import { TaskPriority, TaskStatus } from "src/common/enums";

export class CreateTaskDto{
    @IsString()
    @IsNotEmpty()
    title:string;
    @IsString()
    @IsNotEmpty()
    description:string;
    @IsString()
    @IsNotEmpty()
    assignedTo:string;
    @IsEnum(TaskStatus)
    @IsNotEmpty()
    status:TaskStatus;
    @IsEnum(TaskPriority)
    @IsNotEmpty()
    priority:TaskPriority;
}