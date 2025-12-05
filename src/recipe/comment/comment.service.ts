import { Injectable, NotFoundException } from '@nestjs/common';
import { CommentRepository } from './comment.repository';
import { CreateCommentDto } from './comment.dto';
import { RecipeService } from '../recipe.service';
@Injectable()
export class CommentService {
  constructor(
    private readonly commentRepository: CommentRepository,
    private readonly recipeService: RecipeService,
  ) {}
  async add(
    userId: string,
    recipeId: string,
    createCommentDto: CreateCommentDto,
  ) {
    await this.recipeService.show(recipeId);
    return this.commentRepository.create(userId, recipeId, createCommentDto);
  }
  async edit(
    userId: string,
    id: string,
    commentId: string,
    createCommentDto: CreateCommentDto,
  ) {
    await this.recipeService.show(id);
    const comment = await this.commentRepository.update(
      userId,
      id,
      commentId,
      createCommentDto,
    );
    if (!comment) {
      throw new NotFoundException('Comment not found');
    }
    return comment;
  }
  async remove(userId: string, id: string, commentId: string) {
    const comment = await this.commentRepository.delete(userId, id, commentId);
    if (!comment) {
      throw new NotFoundException('Comment not found');
    }
    return comment;
  }
}
