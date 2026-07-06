import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().default(3000),

  DATABASE_URL: Joi.string().uri().required(),

  STELLAR_NETWORK: Joi.string()
    .valid('testnet', 'mainnet')
    .default('testnet'),
  STELLAR_HORIZON_URL: Joi.string().uri().required(),
  SOROBAN_RPC_URL: Joi.string().uri().required(),

  WALLET_ENCRYPTION_KEY: Joi.string().min(32).required(),

  WHATSAPP_API_URL: Joi.string().uri().default('https://graph.facebook.com'),
  WHATSAPP_ACCESS_TOKEN: Joi.string().allow('').optional(),
  WHATSAPP_PHONE_NUMBER_ID: Joi.string().allow('').optional(),
  WHATSAPP_VERIFY_TOKEN: Joi.string().allow('').optional(),
});
