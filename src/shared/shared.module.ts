import { Module } from '@nestjs/common';
import { JwtGuard } from './guard/jwt.guard';
import { JwtModule } from '../jwt/jwt.module';
import { AiService } from './service/ai/ai.service';

@Module({
  imports: [JwtModule],
  providers: [JwtGuard, AiService],
  exports: [JwtGuard, JwtModule, AiService],
})
export class SharedModule {}
