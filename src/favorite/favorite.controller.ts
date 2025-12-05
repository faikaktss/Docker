import {
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
} from '@nestjs/common';
import { FavoriteService } from './favorite.service';
import { JwtGuard } from '../shared/guard/jwt.guard';
import { UseGuards } from '@nestjs/common';
import type { Request } from 'express';
@UseGuards(JwtGuard)
@Controller('favorites')
export class FavoriteController {
  constructor(private readonly favoriteService: FavoriteService) {}
  @Post(':recipeId')
  async add(
    @Param('recipeId', ParseUUIDPipe) recipeId: string,
    @Req() req: Request,
  ) {
    return this.favoriteService.add(req.user.userId, recipeId);
  }
  @Delete(':recipeId')
  async remove(
    @Param('recipeId', ParseUUIDPipe) recipeId: string,
    @Req() req: Request,
  ) {
    return this.favoriteService.remove(req.user.userId, recipeId);
  }
  @Get()
  async list(@Req() req: Request) {
    return this.favoriteService.list(req.user.userId);
  }
}
