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
import { UserService } from './user.service';
import { userCreateDto } from './dto/userCreate.dto';
import { User } from './user.schema';
import { userUpdateDto } from './dto/userUpdate.dto';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @Get()
  async getAllUser(): Promise<User[]> {
    return await this.userService.getAllUser();
  }

  /**
   * 
   * @param id 
   * @returns 
   */
  @Get(':id')
  async getUserById(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<User> {
    return this.userService.getUserById(id);
  }

  @Post()
  async createUser(@Body() userCreateDto: userCreateDto): Promise<User> {
    return this.userService.createUser(userCreateDto);
  }

  @Delete(':id')
  async deleteUserById(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<User> {
    return this.userService.deleteUserById(id);
  }

  @Patch(':id')
  async updateUser(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() userUpdateDto: userUpdateDto,
  ): Promise<User> {
    return this.userService.updateUser(id, userUpdateDto);
  }
}
