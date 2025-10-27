import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.schema';
import { userCreateDto } from './dto/userCreate.dto';
import { v4 as uuid } from 'uuid';
import { userUpdateDto } from './dto/userUpdate.dto';
@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async getAllUser(): Promise<User[]> {
    try {
      const result = await this.userModel.find();
      return result;
    } catch (error) {
      throw new NotFoundException(`Error fetching users: ${error}`);
    }
  }
  async getUserById(id: string): Promise<User> {
    try {
      const user = await this.userModel.findOne({ id: id });
      if (!user) {
        throw new NotFoundException(`user with ${id} was not found !`);
      }
      return user;
    } catch (error) {
      throw new NotFoundException(`Error fetching user: ${error}`);
    }
  }
  async createUser(userCreateDto: userCreateDto) {
    try {
      const result = await this.userModel.create({
        id: uuid(),
        username: userCreateDto.username,
        role: userCreateDto.role,
      });
      return result;
    } catch (error) {
      throw new NotFoundException(`Error creating user: ${error}`);
    }
  }
  async deleteUserById(id: string) {
    try {
      const result = await this.userModel.findOneAndDelete({ id: id });
      if (!result) {
        throw new NotFoundException(`user with ${id} was not found !`);
      }
      return result;
    } catch (error) {
      throw new NotFoundException(`Error deleting user: ${error}`);
    }
  }
  async updateUser(id: string, userUpdateDto: userUpdateDto) {
    try {
      const updatedUser = await this.userModel.findOneAndUpdate(
        { id },
        { $set: userUpdateDto },
        { new: true, runValidators: true },
      );
      if (!updatedUser) {
        throw new NotFoundException(`user with ${id} was not found !`);
      }
      return updatedUser;
    } catch (error) {
      throw new NotFoundException(`Error updating user: ${error}`);
    }
  }
}
