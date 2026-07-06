import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('wallets')
export class Wallet {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'user_id' })
  userId!: string;

  @Column({ name: 'stellar_public_key', unique: true })
  stellarPublicKey!: string;

  @Column({ name: 'encrypted_secret' })
  encryptedSecret!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
