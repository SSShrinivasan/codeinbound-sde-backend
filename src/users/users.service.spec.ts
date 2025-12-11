import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { NotFoundException, ConflictException } from '@nestjs/common';

describe('UsersService', () => {
  let service: UsersService;
  let repo: Repository<User>;

  const mockUser = {
    id: 1,
    name: 'John',
    email: 'john@test.com',
    password: 'hashedpass',
  };

  const mockRepository = {
    create: jest.fn().mockReturnValue(mockUser),
    save: jest.fn().mockResolvedValue(mockUser),
    find: jest.fn().mockResolvedValue([mockUser]),
    findOneBy: jest.fn().mockResolvedValue(mockUser),
    findOne: jest.fn().mockResolvedValue(mockUser),
    update: jest.fn().mockResolvedValue({ affected: 1 }),
    delete: jest.fn().mockResolvedValue({ affected: 1 }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repo = module.get(getRepositoryToken(User));
  });

  it('should create a user', async () => {
    const result = await service.create(mockUser);
    expect(result).toEqual(mockUser);
    expect(repo.create).toHaveBeenCalled();
    expect(repo.save).toHaveBeenCalled();
  });

  it('should return all users', async () => {
    const result = await service.findAll();
    expect(result).toEqual([mockUser]);
  });

  it('should find a user by id', async () => {
    const result = await service.findOne(1);
    expect(result).toEqual(mockUser);
  });

  it('should throw if user not found', async () => {
    jest.spyOn(repo, 'findOneBy').mockResolvedValueOnce(null);

    await expect(service.findOne(2)).rejects.toThrow(NotFoundException);
  });

  it('should update a user', async () => {
    const result = await service.update(1, mockUser);
    expect(result.affected).toBe(1);
  });

  it('should delete a user', async () => {
    const result = await service.remove(1);
    expect(result.affected).toBe(1);
  });
});
