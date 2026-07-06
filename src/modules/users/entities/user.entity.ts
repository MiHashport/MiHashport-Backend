import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'whatsapp_phone_number', unique: true })
  whatsappPhoneNumber!: string;

  @Column({ name: 'stellar_public_key', nullable: true })
  stellarPublicKey?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
