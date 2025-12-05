import { Module } from '@nestjs/common';
import { RecipeService } from './recipe.service';
import { RecipeRepository } from './recipe.repository';
import { RecipeController } from './recipe.controller';
import { SharedModule } from '../shared/shared.module';
import { PrismaModule } from '../prisma/prisma.module';
import { CommentService } from './comment/comment.service';
import { CommentRepository } from './comment/comment.repository';

@Module({
  imports: [SharedModule, PrismaModule],
  providers: [
    RecipeService,
    RecipeRepository,
    CommentService,
    CommentRepository,
  ],
  controllers: [RecipeController],
  exports: [RecipeService],
})
export class RecipeModule {}
