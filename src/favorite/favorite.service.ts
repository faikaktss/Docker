import { BadRequestException, Injectable } from '@nestjs/common';
import { FavoriteRepository } from './favorite.repository';
import { RecipeService } from '../recipe/recipe.service';

@Injectable()
export class FavoriteService {
  constructor(
    private readonly favoriteRepository: FavoriteRepository,
    private readonly recipeService: RecipeService,
  ) {}
  private async check(userId: string, recipeId: string) {
    const favorite = await this.favoriteRepository.find(userId, recipeId);
    return favorite ?? null;
  }
  async add(userId: string, recipeId: string) {
    await this.recipeService.show(recipeId);
    const isFavorite = await this.check(userId, recipeId);
    if (isFavorite) {
      throw new BadRequestException('Favorite already exists');
    }
    return this.favoriteRepository.create(userId, recipeId);
  }
  async remove(userId: string, recipeId: string) {
    const isFavorite = await this.check(userId, recipeId);
    if (!isFavorite) {
      throw new BadRequestException('Favorite does not exist');
    }
    return this.favoriteRepository.delete(userId, recipeId);
  }
  async list(userId: string) {
    return this.favoriteRepository.index(userId);
  }
}
