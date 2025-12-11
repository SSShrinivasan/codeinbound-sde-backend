import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;

  const mockAuthService = {
    register: jest.fn().mockResolvedValue({ id: 1, email: 'new@test.com' }),
    login: jest.fn().mockResolvedValue({ access_token: 'test-token' }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call login and return token', async () => {
    const result = await controller.login({ email: 'test@test.com', password: '12345' });
    expect(result).toEqual({ access_token: 'test-token' });
  });

  it('should call register', async () => {
    const result = await controller.register({ name: 'New', email: 'new@test.com', password: '12345' });
    expect(result).toEqual({ id: 1, email: 'new@test.com' });
  });
});
