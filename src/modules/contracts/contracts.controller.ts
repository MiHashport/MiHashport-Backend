import { Body, Controller, Post } from '@nestjs/common';
import { ContractsService } from './contracts.service';
import { DeployContractDto } from './dto/deploy-contract.dto';
import { InvokeContractDto } from './dto/invoke-contract.dto';

@Controller('contracts')
export class ContractsController {
  constructor(private readonly contractsService: ContractsService) {}

  @Post('deploy')
  deploy(@Body() dto: DeployContractDto) {
    return this.contractsService.deploy(dto);
  }

  @Post('invoke')
  invoke(@Body() dto: InvokeContractDto) {
    return this.contractsService.invoke(dto);
  }
}
