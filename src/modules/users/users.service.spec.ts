import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let repository: Repository<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: {
            create: jest.fn((dto: Partial<User>) => dto),
            save: jest.fn((user) => Promise.resolve({ id: '1', ...user })),
            findOne: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repository = module.get<Repository<User>>(getRepositoryToken(User));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates a user', async () => {
    const user = await service.create({ whatsappPhoneNumber: '+15551234567' });
    expect(user.whatsappPhoneNumber).toBe('+15551234567');
  });

  it('throws when no user is found for a phone number', async () => {
    jest.spyOn(repository, 'findOne').mockResolvedValue(null);
    await expect(service.findByPhoneNumber('+10000000000')).rejects.toThrow(
      NotFoundException,
    );
  });
});
