import { Injectable, NotImplementedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Keypair } from '@stellar/stellar-sdk';
import { Repository } from 'typeorm';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { Wallet } from './entities/wallet.entity';

export interface GeneratedKeypair {
  publicKey: string;
  secret: string;
}

@Injectable()
export class WalletService {
  constructor(
    @InjectRepository(Wallet)
    private readonly walletsRepository: Repository<Wallet>,
  ) {}

  generateKeypair(): GeneratedKeypair {
    const keypair = Keypair.random();
    return {
      publicKey: keypair.publicKey(),
      secret: keypair.secret(),
    };
  }

  async create(dto: CreateWalletDto): Promise<Wallet> {
    // TODO: encrypt the generated secret with WALLET_ENCRYPTION_KEY before persisting.
    return Promise.reject(
      new NotImplementedException(
        `Wallet creation for user ${dto.userId} is not yet implemented`,
      ),
    );
  }

  getBalance(stellarPublicKey: string): Promise<never> {
    // TODO: fetch balances from Horizon via the stellar module.
    return Promise.reject(
      new NotImplementedException(
        `Balance lookup for ${stellarPublicKey} is not yet implemented`,
      ),
    );
  }
}
