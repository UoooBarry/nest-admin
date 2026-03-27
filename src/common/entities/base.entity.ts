import {
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

export abstract class BaseEntity {
  @PrimaryGeneratedColumn({ comment: 'Primary Key' })
  id: number;

  @CreateDateColumn({ type: 'timestamp', comment: 'Created time' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp', comment: 'Updated time' })
  updatedAt: Date;

  @DeleteDateColumn({ 
    type: 'timestamp', 
    comment: 'soft delete time', 
    nullable: true, 
    select: false
  })
  deletedAt: Date;
}
