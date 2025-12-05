import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  ParseUUIDPipe,
} from '@nestjs/common';
import { RecipeService } from './recipe.service';
import { JwtGuard } from '../shared/guard/jwt.guard';
import { UseGuards } from '@nestjs/common';
import { CreateRecipeDto } from './recipe.dto';
import type { Request } from 'express';
import { CommentService } from './comment/comment.service';
import { CreateCommentDto } from './comment/comment.dto';

@UseGuards(JwtGuard)
@Controller('recipes')
export class RecipeController {
  constructor(
    private readonly recipeService: RecipeService,
    private readonly commentService: CommentService,
  ) {}
  @Post()
  create(@Body() createRecipeDto: CreateRecipeDto, @Req() req: Request) {
    return this.recipeService.add(req.user.userId, createRecipeDto);
  }
  @Get(':id')
  show(@Param('id', ParseUUIDPipe) id: string) {
    return this.recipeService.show(id);
  }
  @Get()
  findAll() {
    return this.recipeService.findAll();
  }
  @Delete(':id')
  delete(@Param('id', ParseUUIDPipe) id: string, @Req() req: Request) {
    return this.recipeService.delete(req.user.userId, id);
  }
  @Post(':id/comments')
  createComment(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() createCommentDto: CreateCommentDto,
    @Req() req: Request,
  ) {
    return this.commentService.add(req.user.userId, id, createCommentDto);
  }
  @Patch(':id/comments/:commentId')
  updateComment(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('commentId', ParseUUIDPipe) commentId: string,
    @Body() createCommentDto: CreateCommentDto,
    @Req() req: Request,
  ) {
    return this.commentService.edit(
      req.user.userId,
      id,
      commentId,
      createCommentDto,
    );
  }
  @Delete(':id/comments/:commentId')
  deleteComment(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('commentId', ParseUUIDPipe) commentId: string,
    @Req() req: Request,
  ) {
    return this.commentService.remove(req.user.userId, id, commentId);
  }
}
