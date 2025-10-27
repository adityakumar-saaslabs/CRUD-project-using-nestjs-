import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { TaskPriority, TaskStatus } from 'src/common/enums';

export class UpdateTaskDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  title?: string;
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  description?: string;
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  assignedTo?: string;
  @IsEnum(TaskStatus)
  @IsNotEmpty()
  @IsOptional()
  status?: TaskStatus;
  @IsEnum(TaskPriority)
  @IsNotEmpty()
  @IsOptional()
  priority?: TaskPriority;
}
