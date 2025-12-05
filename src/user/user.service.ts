import { Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './user.dto';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}
  async add(createUserDto: CreateUserDto) {
    return this.userRepository.create(createUserDto);
  }
  async search(email: string) {
    return this.userRepository.search(email);
  }
  async show(id: string) {
    const user = await this.userRepository.show(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}
