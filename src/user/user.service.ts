import { HttpException, Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './user.schema.js';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import type  { Request } from 'express';
import * as bcrypt from 'bcrypt';
const SaltOrRounds = 10;
@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>,
   private jwtService: JwtService) {}
  async create(createUserDto: CreateUserDto) {
        // bussiness logic to create a user
        // name, email, password 

         //If User Exist
        const ifUserExist = await this.userModel.findOne({ email: createUserDto.email });
       
        if (ifUserExist) {
          throw new HttpException('User already exists', 400);
        }

        //password hashing
        const password = await bcrypt.hash(createUserDto.password, SaltOrRounds);
        const user = {
          password,
          role: createUserDto.role ?? 'user',
          active: createUserDto.active ?? true,
        }
    return {
      status: 200,
      message: 'User created successfully',
      data: await this.userModel.create({ ...createUserDto, ...user }),
    };
  }

  async findAll() {
    return await this.userModel.find().select('-password -__v -active')
  }

  async findOne(id: string) { 
    const user = await  this.userModel.findById(id).select('-password -__v')
    if(!user) {
      throw new HttpException('User not found', 404);
    }
    return {
      status: 200,
      message: 'User found successfully',
      data: user,
    };
  }
  

  async  update(id: string, updateUserDto: UpdateUserDto): Promise<{ status: number; message: string; data: User }>  {
    const userExist =await this.userModel.findById(id).select('-password -__v');
    if(!userExist) {
      throw new HttpException('User not found', 404);
    }
    // update password
    let user = {
       ...updateUserDto
      }
    if(updateUserDto.password) {
      const password = await bcrypt.hash(updateUserDto.password, SaltOrRounds);
      user = {
      ...user,
      password,
    }
    }
    const userupdated = await this.userModel.findByIdAndUpdate(id, user, {returnDocument: 'after', runValidators: true})
    if (!userupdated) {
      throw new HttpException('User not found', 404);
    }
    return {
      status: 200,
      message: 'User updated successfully',
      data: userupdated,
    };
  }

  async remove(id: string): Promise<void> {
    const users = await this.userModel.findById(id).select('-password -__v');
    if(!users) {
      throw new HttpException('User not found', 404);
    }
    await this.userModel.findByIdAndDelete(id);

  }
}
