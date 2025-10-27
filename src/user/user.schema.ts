import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { UserRole } from 'src/common/enums';
@Schema({ timestamps: true, collection: 'users' })
export class User {
  @Prop({ required: true })
  id: string;
  @Prop({ required: true })
  username: string;
  @Prop({ required: true })
  role: UserRole;
  @Prop()
  createdAt?: Date;
  @Prop()
  updatedAt?: Date;
}
export const userSchema = SchemaFactory.createForClass(User);
