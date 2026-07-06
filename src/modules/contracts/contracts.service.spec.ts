import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { ContractsService } from './contracts.service';

describe('ContractsService', () => {
  let service: ContractsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ContractsService,
        {
          provide: ConfigService,
          useValue: { get: () => 'https://soroban-testnet.stellar.org' },
        },
      ],
    }).compile();

    service = module.get<ContractsService>(ContractsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('does not yet implement contract deployment', async () => {
    await expect(
      service.deploy({ sourceSecret: 'S...', wasmHash: 'abc123' }),
    ).rejects.toThrow('not yet implemented');
  });
});
