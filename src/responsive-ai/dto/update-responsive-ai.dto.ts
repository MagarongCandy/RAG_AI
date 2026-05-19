import { PartialType } from '@nestjs/mapped-types';
import { CreateResponsiveAiDto } from './create-responsive-ai.dto';

export class UpdateResponsiveAiDto extends PartialType(CreateResponsiveAiDto) {}
