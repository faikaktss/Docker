import { BadRequestException, Injectable } from '@nestjs/common';
import { UserService } from '../user/user.service';
import * as argon2 from 'argon2';
import { JwtService } from '../jwt/jwt.service';
import { LoginDto, RegisterDto } from './auth.dto';
@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}
  async register(registerDto: RegisterDto) {
    const user = await this.userService.search(registerDto.email);
    if (user) {
      throw new BadRequestException('User already exists');
    }
    try {
      const hashedPassword = await argon2.hash(registerDto.password);
      const newUser = await this.userService.add({
        ...registerDto,
        password: hashedPassword,
      });
      return this.jwtService.generateToken({
        userId: newUser.id,
        role: newUser.role,
      });
    } catch (error) {
      console.log(error);
      throw new BadRequestException('Failed to register user');
    }
  }
  async login(loginDto: LoginDto) {
    const user = await this.userService.search(loginDto.email);
    if (!user) {
      throw new BadRequestException('Invalid credentials');
    }
    const isPasswordValid = await argon2.verify(
      user.password,
      loginDto.password,
    );
    if (!isPasswordValid) {
      throw new BadRequestException('Invalid credentials');
    }
    return this.jwtService.generateToken({
      userId: user.id,
      role: user.role,
    });
  }
  async logout(header: string) {
    return this.jwtService.logout(header);
  }
  async refresh(header: string) {
    return this.jwtService.refresh(header);
  }
}
