import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { Wallet } from './entities/wallet.entity';
import { WalletService } from './wallet.service';

@Controller('wallets')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Post()
  create(@Body() dto: CreateWalletDto): Promise<Wallet> {
    return this.walletService.create(dto);
  }

  @Get(':stellarPublicKey/balance')
  getBalance(@Param('stellarPublicKey') stellarPublicKey: string) {
    return this.walletService.getBalance(stellarPublicKey);
  }
}
