import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { TaskPriority, TaskStatus } from 'src/common/enums';

@Schema({ _id: false, timestamps: true, collection: 'tasks' })
export class Task {
  @Prop({ require: true })
  id: string;
  @Prop({ require: true })
  title: string;
  @Prop({ require: true })
  description: string;
  @Prop({ require: true })
  assignedTo: string;
  @Prop({ require: true })
  status: TaskStatus;
  @Prop({ require: true })
  priority: TaskPriority;
  @Prop({ require: true })
  createdAt: Date;
  @Prop({ require: true })
  updatedAt: Date;
}
export const taskSchema = SchemaFactory.createForClass(Task);
