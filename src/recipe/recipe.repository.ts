import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRecipeDto, IngredientDto } from './recipe.dto';

@Injectable()
export class RecipeRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    userId: string,
    recipe: string,
    createRecipeDto: CreateRecipeDto,
  ) {
    return this.prisma.recipe.create({
      data: {
        userId,
        recipe,
        recipeIngredients: {
          createMany: {
            data: createRecipeDto.ingredients.map(
              (ingredient: IngredientDto) => ({
                ingredient: ingredient.ingredient,
                quantity: ingredient.quantity,
              }),
            ),
          },
        },
      },
      include: {
        recipeIngredients: true,
      },
    });
  }
  async find(id: string) {
    return this.prisma.recipe.findUnique({
      where: { id },
      select: {
        id: true,
        recipe: true,
        recipeIngredients: true,
        comments: true,
        User: {
          select: {
            id: true,
            name: true,
            email: true,
            photo: true,
          },
        },
        _count: {
          select: {
            comments: true,
            favorites: true,
          },
        },
      },
    });
  }
  async index() {
    return this.prisma.recipe.findMany({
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
        _count: {
          select: {
            comments: true,
            favorites: true,
          },
        },
      },
    });
  }
  async delete(userId: string, id: string) {
    return this.prisma.recipe.delete({
      where: { id, userId },
    });
  }
}
