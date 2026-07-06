import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { WhatsappService } from './whatsapp.service';

describe('WhatsappService', () => {
  let service: WhatsappService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WhatsappService,
        { provide: HttpService, useValue: {} },
        {
          provide: ConfigService,
          useValue: { get: () => 'expected-verify-token' },
        },
      ],
    }).compile();

    service = module.get<WhatsappService>(WhatsappService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns the challenge when the verify token matches', () => {
    const result = service.verifyWebhook(
      'subscribe',
      'expected-verify-token',
      'challenge-123',
    );
    expect(result).toBe('challenge-123');
  });

  it('rejects verification when the token does not match', () => {
    expect(() =>
      service.verifyWebhook('subscribe', 'wrong-token', 'challenge-123'),
    ).toThrow();
  });

  it('extracts text messages from a webhook payload', () => {
    const messages = service.parseIncomingMessages({
      object: 'whatsapp_business_account',
      entry: [
        {
          id: 'entry-1',
          changes: [
            {
              field: 'messages',
              value: {
                messages: [
                  {
                    from: '15551234567',
                    id: 'wamid.1',
                    timestamp: '1700000000',
                    type: 'text',
                    text: { body: 'send 10 XLM to Ada' },
                  },
                ],
              },
            },
          ],
        },
      ],
    });

    expect(messages).toEqual([
      { from: '15551234567', text: 'send 10 XLM to Ada' },
    ]);
  });
});
