import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async create(dto: CreateUserDto): Promise<User> {
    const user = this.usersRepository.create(dto);
    return this.usersRepository.save(user);
  }

  async findByPhoneNumber(whatsappPhoneNumber: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { whatsappPhoneNumber },
    });

    if (!user) {
      throw new NotFoundException(
        `No user found for phone number ${whatsappPhoneNumber}`,
      );
    }

    return user;
  }
}
