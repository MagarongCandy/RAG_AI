import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { CreateResponsiveAiDto } from './dto/create-responsive-ai.dto';
import { ResponsiveAi } from './entities/responsive-ai.entity';

@Injectable()
export class ResponsiveAiService {
  constructor(
    @InjectRepository(ResponsiveAi)
    private readonly repo: Repository<ResponsiveAi>,
    private readonly config: ConfigService,
  ) {}

  //Promise is TypeScript's way of saying "this function will finish later, not instantly".
  async create(dto: CreateResponsiveAiDto): Promise<ResponsiveAi> {
    const apiKey = this.config.get<string>('OPENROUTER_API_KEY');

    const { data } = await axios.post<{ data: { embedding: number[] }[] }>(
      'https://openrouter.ai/api/v1/embeddings',
      { model: 'baai/bge-m3', input: dto.text, encoding_format: 'float' },
      { headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' } },
    ).catch((err) => {
      throw new HttpException(`Embedding API error: ${err.message}`, HttpStatus.BAD_GATEWAY);
    });

    const embedding: number[] = data.data[0].embedding;
    const vectorString = `[${embedding.join(',')}]`;

    const result = await this.repo.query(
      `INSERT INTO intern_peam.knowledge_chunks (content, metadata, embed
       VALUES ($1, $2, $3::vector)
       RETURNING id, content, metadata, embedding`,
      [dto.text, '{}', vectorString],
    );

    return result[0];
  }

  async search(dto: CreateResponsiveAiDto): Promise<{ answer: string; similarity: number }> {
    const apiKey = this.config.get<string>('OPENROUTER_API_KEY');

    const { data: embedData } = await axios.post<{ data: { embedding: number[] }[] }>(
      'https://openrouter.ai/api/v1/embeddings',
      { model: 'baai/bge-m3', input: dto.text, encoding_format: 'float' },
      { headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' } },
    ).catch((err) => {
      throw new HttpException(`Embedding API error: ${err.message}`, HttpStatus.BAD_GATEWAY);
    });

    const embedding: number[] = embedData.data[0].embedding;
    const vectorString = `[${embedding.join(',')}]`;

    const rows = await this.repo.query(
      `SELECT content, 1 - (embedding <=> $1::vector) AS similarity
       FROM intern_peam.knowledge_chunks
       ORDER BY embedding <=> $1::vector
       LIMIT 1`,
      [vectorString],
    );

    if (!rows.length) {
      throw new HttpException('No matching content found', HttpStatus.NOT_FOUND);
    }

    const { content, similarity } = rows[0];

    const { data: chatData } = await axios.post<{ choices: { message: { content: string } }[] }>(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'qwen/qwen3.5-27b',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant. Answer the user question naturally and clearly based only on the provided context. If the context is in Thai, answer in Thai.',
          },
          {
            role: 'user',
            content: `Context: ${content}\n\nQuestion: ${dto.text}`,
          },
        ],
      },
      { headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' } },
    ).catch((err) => {
      throw new HttpException(`AI model error: ${err.message}`, HttpStatus.BAD_GATEWAY);
    });

    const answer = chatData.choices[0].message.content;

    return { answer, similarity };
  }

  findAll() {
    return this.repo.query(
      `SELECT id, content, metadata, embedding FROM intern_peam.knowledge_chunks ORDER BY id DESC`,
    );
  }
}
