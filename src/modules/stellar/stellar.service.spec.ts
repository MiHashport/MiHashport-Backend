import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { Networks } from '@stellar/stellar-sdk';
import { StellarService } from './stellar.service';

describe('StellarService', () => {
  let service: StellarService;

  const buildModule = async (network: 'testnet' | 'mainnet') => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StellarService,
        {
          provide: ConfigService,
          useValue: {
            get: (key: string) =>
              key === 'stellar.network'
                ? network
                : 'https://horizon-testnet.stellar.org',
          },
        },
      ],
    }).compile();

    return module.get<StellarService>(StellarService);
  };

  it('should be defined', async () => {
    service = await buildModule('testnet');
    expect(service).toBeDefined();
  });

  it('resolves the testnet passphrase', async () => {
    service = await buildModule('testnet');
    expect(service.getNetworkPassphrase()).toBe(Networks.TESTNET);
  });

  it('resolves the mainnet passphrase', async () => {
    service = await buildModule('mainnet');
    expect(service.getNetworkPassphrase()).toBe(Networks.PUBLIC);
  });
});
