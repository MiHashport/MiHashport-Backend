import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { SendPaymentDto } from './dto/send-payment.dto';
import { SwapDto } from './dto/swap.dto';
import { StellarService } from './stellar.service';

@Controller('stellar')
export class StellarController {
  constructor(private readonly stellarService: StellarService) {}

  @Get('account/:publicKey')
  getAccount(@Param('publicKey') publicKey: string) {
    return this.stellarService.getAccount(publicKey);
  }

  @Post('payments')
  sendPayment(@Body() dto: SendPaymentDto) {
    return this.stellarService.sendPayment(dto);
  }

  @Post('swap')
  swap(@Body() dto: SwapDto) {
    return this.stellarService.swap(dto);
  }
}
