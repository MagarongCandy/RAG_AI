import { Test, TestingModule } from '@nestjs/testing';
import { ResponsiveAiController } from './responsive-ai.controller';
import { ResponsiveAiService } from './responsive-ai.service';

describe('ResponsiveAiController', () => {
  let controller: ResponsiveAiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ResponsiveAiController],
      providers: [ResponsiveAiService],
    }).compile();

    controller = module.get<ResponsiveAiController>(ResponsiveAiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
