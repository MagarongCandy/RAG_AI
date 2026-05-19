import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResponsiveAiService } from './responsive-ai.service';
import { ResponsiveAiController } from './responsive-ai.controller';
import { ResponsiveAi } from './entities/responsive-ai.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ResponsiveAi])],
  controllers: [ResponsiveAiController],
  providers: [ResponsiveAiService],
})
export class ResponsiveAiModule {}
