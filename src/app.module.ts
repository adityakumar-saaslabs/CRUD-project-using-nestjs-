import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TaskModule } from './task/task.module';
import { MongooseModule } from '@nestjs/mongoose';
import { connect_db_key } from './const';

@Module({
  imports: [UserModule, TaskModule,MongooseModule.forRoot(connect_db_key)],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
