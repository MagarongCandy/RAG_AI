import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('knowledge_chunks')
export class ResponsiveAi {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'text', nullable: false })
    content!: string;

    @Column({ type: 'jsonb', nullable: false, default: {} })
    metadata!: object;

    @Column({ type: 'text', nullable: false })
    embedding!: string;
}
