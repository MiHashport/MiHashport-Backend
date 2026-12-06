import { Injectable, NotImplementedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { rpc } from '@stellar/stellar-sdk';
import { AppConfig } from '../../config/configuration';
import { DeployContractDto } from './dto/deploy-contract.dto';
import { InvokeContractDto } from './dto/invoke-contract.dto';

@Injectable()
export class ContractsService {
  private readonly server: rpc.Server;

  constructor(private readonly configService: ConfigService<AppConfig>) {
    this.server = new rpc.Server(
      this.configService.get('stellar.sorobanRpcUrl', { infer: true }) ?? '',
    );
  }

  deploy(dto: DeployContractDto): Promise<never> {
    // TODO: build a CreateContract host function invocation, sign it with
    // dto.sourceSecret, and submit it via this.server.
    return Promise.reject(
      new NotImplementedException(
        `Deploying contract from wasm ${dto.wasmHash} is not yet implemented`,
      ),
    );
  }

  invoke(dto: InvokeContractDto): Promise<never> {
    // TODO: build an InvokeHostFunction operation for dto.method/dto.args,
    // sign it with dto.sourceSecret, and submit it via this.server.
    return Promise.reject(
      new NotImplementedException(
        `Invoking ${dto.method} on ${dto.contractId} is not yet implemented`,
      ),
    );
  }
}
