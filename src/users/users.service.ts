import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // CREATE USER WITH ERROR HANDLING
  async create(data: any) {
    try {
      const user = this.usersRepository.create(data);
      return await this.usersRepository.save(user);
    } catch (error) {
      // PostgreSQL duplicate email error
      if (error.code === '23505') {
        throw new ConflictException('Email already exists');
      }
      throw error;
    }
  }
  async findByEmail(email: string) {
  return await this.usersRepository.findOne({ where: { email } });
}


  // GET ALL USERS
  findAll() {
    return this.usersRepository.find();
  }

  // GET ONE USER WITH 404 HANDLING
  async findOne(id: number) {
    const user = await this.usersRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  // UPDATE USER WITH 404 HANDLING
  async update(id: number, data: any) {
    const result = await this.usersRepository.update(id, data);

    if (result.affected === 0) {
      throw new NotFoundException(`Cannot update. User with ID ${id} not found`);
    }

    return result;
  }

  // DELETE USER WITH 404 HANDLING
  async remove(id: number) {
    const result = await this.usersRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Cannot delete. User with ID ${id} not found`);
    }

    return result;
  }
}
