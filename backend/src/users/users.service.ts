import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    await this.seedSuperAdmin();
  }

  async seedSuperAdmin() {
    const adminExists = await this.usersRepository.findOne({ where: { role: UserRole.SUPER_ADMIN } });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin', 10);
      const superAdmin = this.usersRepository.create({
        username: 'admin',
        password: hashedPassword,
        role: UserRole.SUPER_ADMIN,
        firstName: 'Super',
        lastName: 'Admin',
      });
      await this.usersRepository.save(superAdmin);
      console.log('Super Admin seeded');
    }
  }

  async create(createUserDto: Partial<User>): Promise<User> {
    const user = this.usersRepository.create(createUserDto);
    if (user.password) {
      user.password = await bcrypt.hash(user.password, 10);
    }
    return this.usersRepository.save(user);
  }

  async findAll() {
    return this.usersRepository.find();
  }

  async findOne(id: string) {
    return this.usersRepository.findOne({ where: { id } });
  }
  
  async findByUsername(username: string): Promise<User | null> {
    return this.usersRepository.findOne({ 
        where: { username }, 
        select: ['id', 'username', 'password', 'role'],
        relations: ['branch']
    });
  }

  async update(id: string, updateUserDto: Partial<User>) {
    if (updateUserDto.password) {
        updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }
    await this.usersRepository.update(id, updateUserDto);
    return this.findOne(id);
  }

  async remove(id: string) {
    return this.usersRepository.delete(id);
  }
}
