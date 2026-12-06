export interface AppConfig {
  nodeEnv: string;
  port: number;
  database: {
    url: string;
  };
  stellar: {
    network: 'testnet' | 'mainnet';
    horizonUrl: string;
    sorobanRpcUrl: string;
  };
  wallet: {
    encryptionKey: string;
  };
  whatsapp: {
    apiUrl: string;
    accessToken: string;
    phoneNumberId: string;
    verifyToken: string;
  };
}

export default (): AppConfig => ({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: parseInt(process.env.PORT ?? '3000', 10),
  database: {
    url: process.env.DATABASE_URL ?? '',
  },
  stellar: {
    network:
      (process.env.STELLAR_NETWORK as 'testnet' | 'mainnet') ?? 'testnet',
    horizonUrl: process.env.STELLAR_HORIZON_URL ?? '',
    sorobanRpcUrl: process.env.SOROBAN_RPC_URL ?? '',
  },
  wallet: {
    encryptionKey: process.env.WALLET_ENCRYPTION_KEY ?? '',
  },
  whatsapp: {
    apiUrl: process.env.WHATSAPP_API_URL ?? 'https://graph.facebook.com',
    accessToken: process.env.WHATSAPP_ACCESS_TOKEN ?? '',
    phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID ?? '',
    verifyToken: process.env.WHATSAPP_VERIFY_TOKEN ?? '',
  },
});
