import { Controller, Get, Post, Body, Patch, Req,Param, Delete, ValidationPipe, UseGuards } from '@nestjs/common';
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { AuthGuard } from './guard/Auth.guard.js';
import type { Request } from 'express'; 
import { Roles } from './decorator/roles.decorator.js';


const SaltOrRounds = 10;

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  
  // @docs Admin Can Create a User
  // @Route POST /api/v1/users
  // @access Private (Admin only)['admin']
  @Post()
  @Roles(['admin'])
  @UseGuards(AuthGuard)
   create( @Body(new ValidationPipe({forbidNonWhitelisted: true})) createUserDto: CreateUserDto) {
   
    return this.userService.create(createUserDto);
  }

  @Get()
  @Roles(['admin'])
  @UseGuards(AuthGuard)
   findAll() {
    return  this.userService.findAll();
  }

   // @docs user Can Get a single User
  // @Route Get /api/v1/users
  // @access public (Admin only)['admin']
  @Get(':id')
  @Roles(['admin'])
  @UseGuards(AuthGuard)
   findOne(@Param('id') id: string) {
    return  this.userService.findOne(id);
  }
  
  // @docs admin Can update a single User
  // @Route update /api/v1/users
  // @access private (Admin only)['admin']
  @Patch(':id')
  @Roles(['admin'])
  @UseGuards(AuthGuard)
   update(@Param('id') id: string, @Body(new ValidationPipe({ forbidNonWhitelisted: true})) updateUserDto: UpdateUserDto) {
    return  this.userService.update(id, updateUserDto);
  }

  // @docs admin Can delete a single User
  // @Route delete /api/v1/users
  // @access private (Admin only)['admin']
  @Delete(':id')
  @Roles(['admin'])
  @UseGuards(AuthGuard)
   remove(@Param('id') id: string) {
    return  this.userService.remove(id);
  }
}
