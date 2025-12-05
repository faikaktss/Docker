import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCommentDto } from './comment.dto';

@Injectable()
export class CommentRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    userId: string,
    recipeId: string,
    createCommentDto: CreateCommentDto,
  ) {
    return this.prisma.comment.create({
      data: {
        userId,
        recipeId,
        content: createCommentDto.content,
      },
    });
  }
  async update(
    userId: string,
    recipeId: string,
    commentId: string,
    createCommentDto: CreateCommentDto,
  ) {
    return this.prisma.comment.update({
      where: { recipeId, userId, id: commentId },
      data: createCommentDto,
    });
  }
  async delete(userId: string, id: string, commentId: string) {
    return this.prisma.comment.delete({
      where: { recipeId: id, userId, id: commentId },
    });
  }
}
