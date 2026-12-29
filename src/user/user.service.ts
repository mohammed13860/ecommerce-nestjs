import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './user.schema.js';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import type  { Request } from 'express';
@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModal: Model<User>,
   private jwtService: JwtService) {}
  create(createUserDto: CreateUserDto, payload) {
    
    return this.userModal.create(createUserDto);
  }

  findAll() {
    return this.userModal.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
