import { Controller, Get, Post, Body, Patch, Req,Param, Delete, ValidationPipe, UseGuards } from '@nestjs/common';
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { AuthGuard } from './guard/Auth.guard.js';
import type { Request } from 'express'; 
import { Roles } from './decorator/roles.decorator.js';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  

  @Post()
  @Roles(['admin'])
  @UseGuards(AuthGuard)
  create( @Req() req, @Body(new ValidationPipe({ forbidNonWhitelisted: true })) createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto, req.user);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body(new ValidationPipe()) updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
