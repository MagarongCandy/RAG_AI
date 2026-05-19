import { Test, TestingModule } from '@nestjs/testing';
import { ResponsiveAiService } from './responsive-ai.service';

describe('ResponsiveAiService', () => {
  let service: ResponsiveAiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ResponsiveAiService],
    }).compile();

    service = module.get<ResponsiveAiService>(ResponsiveAiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
