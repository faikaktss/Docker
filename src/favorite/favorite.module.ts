import { Module } from '@nestjs/common';
import { FavoriteService } from './favorite.service';
import { FavoriteController } from './favorite.controller';
import { FavoriteRepository } from './favorite.repository';
import { PrismaModule } from '../prisma/prisma.module';
import { RecipeModule } from '../recipe/recipe.module';
import { SharedModule } from '../shared/shared.module';

@Module({
  imports: [PrismaModule, RecipeModule, SharedModule],
  providers: [FavoriteService, FavoriteRepository],
  controllers: [FavoriteController],
})
export class FavoriteModule {}
