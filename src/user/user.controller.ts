import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtGuard } from '../shared/guard/jwt.guard';
import type { Request } from 'express';

@UseGuards(JwtGuard)
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get()
  async show(@Req() req: Request) {
    return this.userService.show(req.user.userId);
  }
}
