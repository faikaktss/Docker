import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { RecipeRepository } from './recipe.repository';
import { AiService } from '../shared/service/ai/ai.service';
import { CreateRecipeDto } from './recipe.dto';

@Injectable()
export class RecipeService {
  constructor(
    private readonly recipeRepository: RecipeRepository,
    private readonly aiService: AiService,
  ) {}
  async add(userId: string, createRecipeDto: CreateRecipeDto) {
    try {
      const recipe = await this.aiService.askAi(
        `make a recipe with these ingredients: ${createRecipeDto.ingredients
          .map((item) => {
            return `${item.ingredient}:${item.quantity}`;
          })
          .join(', ')} and return only the recipe no other text`,
      );
      if (!recipe) {
        throw new BadRequestException('Failed to create recipe');
      }
      await this.recipeRepository.create(userId, recipe, createRecipeDto);
      return { recipe };
    } catch (error) {
      console.log(error);
      throw new BadRequestException('Failed to create recipe');
    }
  }
  async show(id: string) {
    const recipe = await this.recipeRepository.find(id);
    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }
    return recipe;
  }
  async findAll() {
    return this.recipeRepository.index();
  }
  async delete(userId: string, id: string) {
    const recipe = await this.recipeRepository.find(id);
    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }
    await this.recipeRepository.delete(userId, id);
    return { message: 'Recipe deleted successfully' };
  }
}
