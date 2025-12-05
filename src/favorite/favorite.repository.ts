import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FavoriteRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(userId: string, recipeId: string) {
    return this.prisma.favorite.create({
      data: { userId, recipeId },
    });
  }
  async delete(userId: string, recipeId: string) {
    return this.prisma.favorite.delete({
      where: { userId_recipeId: { userId, recipeId } },
    });
  }
  async find(userId: string, recipeId: string) {
    return this.prisma.favorite.findUnique({
      where: { userId_recipeId: { userId, recipeId } },
    });
  }
  async index(userId: string) {
    return this.prisma.favorite.findMany({
      where: { userId },
      select: {
        Recipe: {
          select: {
            id: true,
            recipe: true,
            User: {
              select: {
                id: true,
                name: true,
                email: true,
                photo: true,
              },
            },
          },
        },
      },
    });
  }
}
