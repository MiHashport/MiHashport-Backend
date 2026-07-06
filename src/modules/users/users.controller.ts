import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/user.entity';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() dto: CreateUserDto): Promise<User> {
    return this.usersService.create(dto);
  }

  @Get(':phoneNumber')
  findByPhoneNumber(@Param('phoneNumber') phoneNumber: string): Promise<User> {
    return this.usersService.findByPhoneNumber(phoneNumber);
  }
}
