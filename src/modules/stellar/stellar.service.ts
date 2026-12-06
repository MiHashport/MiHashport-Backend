import { Injectable, NotImplementedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Horizon, Networks } from '@stellar/stellar-sdk';
import { AppConfig } from '../../config/configuration';
import { SendPaymentDto } from './dto/send-payment.dto';
import { SwapDto } from './dto/swap.dto';

@Injectable()
export class StellarService {
  private readonly server: Horizon.Server;

  constructor(private readonly configService: ConfigService<AppConfig>) {
    this.server = new Horizon.Server(
      this.configService.get('stellar.horizonUrl', { infer: true }) ?? '',
    );
  }

  getNetworkPassphrase(): string {
    const network = this.configService.get('stellar.network', {
      infer: true,
    });
    return network === 'mainnet' ? Networks.PUBLIC : Networks.TESTNET;
  }

  async getAccount(publicKey: string): Promise<Horizon.AccountResponse> {
    return this.server.loadAccount(publicKey);
  }

  sendPayment(dto: SendPaymentDto): Promise<never> {
    // TODO: build and submit a Stellar payment transaction via this.server.
    return Promise.reject(
      new NotImplementedException(
        `Payment to ${dto.destinationPublicKey} is not yet implemented`,
      ),
    );
  }

  swap(dto: SwapDto): Promise<never> {
    // TODO: build and submit a path payment strict send transaction for the swap.
    return Promise.reject(
      new NotImplementedException(
        `Swap from ${dto.sendAssetCode} to ${dto.destAssetCode} is not yet implemented`,
      ),
    );
  }
}
