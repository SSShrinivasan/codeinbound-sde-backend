import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  const mockUser = {
    id: 1,
    name: 'John',
    email: 'john@test.com',
    password: 'hashedpass',
  };

  const mockService = {
    create: jest.fn().mockResolvedValue(mockUser),
    findAll: jest.fn().mockResolvedValue([mockUser]),
    findOne: jest.fn().mockResolvedValue(mockUser),
    update: jest.fn().mockResolvedValue({ affected: 1 }),
    remove: jest.fn().mockResolvedValue({ affected: 1 }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);
  });

  it('should create a user', async () => {
    const dto: CreateUserDto = {
      name: 'John',
      email: 'john@test.com',
      password: '12345',
    };

    expect(await controller.create(dto)).toEqual(mockUser);
    expect(service.create).toHaveBeenCalled();
  });

  it('should return all users', async () => {
    expect(await controller.findAll()).toEqual([mockUser]);
  });

  it('should get one user', async () => {
    expect(await controller.findOne(1)).toEqual(mockUser);
  });

  it('should update a user', async () => {
    expect(await controller.update(1, mockUser)).toEqual({ affected: 1 });
  });

  it('should delete a user', async () => {
    expect(await controller.remove(1)).toEqual({ affected: 1 });
  });
});
