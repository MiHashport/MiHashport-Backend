import { HttpService } from '@nestjs/axios';
import {
  ForbiddenException,
  Injectable,
  NotImplementedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppConfig } from '../../config/configuration';
import { WhatsAppWebhookPayload } from './dto/webhook-payload.dto';

@Injectable()
export class WhatsappService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService<AppConfig>,
  ) {}

  verifyWebhook(mode: string, token: string, challenge: string): string {
    const verifyToken = this.configService.get('whatsapp.verifyToken', {
      infer: true,
    });

    if (mode === 'subscribe' && token === verifyToken) {
      return challenge;
    }

    throw new ForbiddenException('Invalid WhatsApp webhook verification');
  }

  parseIncomingMessages(
    payload: WhatsAppWebhookPayload,
  ): Array<{ from: string; text: string }> {
    return payload.entry
      .flatMap((entry) => entry.changes)
      .flatMap((change) => change.value.messages ?? [])
      .filter((message) => message.type === 'text' && message.text)
      .map((message) => ({ from: message.from, text: message.text!.body }));
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- `text` becomes the message body once implemented
  sendMessage(to: string, text: string): Promise<never> {
    // TODO: POST `text` to `${whatsapp.apiUrl}/v20.0/${phoneNumberId}/messages`
    // with this.httpService, authenticated via whatsapp.accessToken.
    return Promise.reject(
      new NotImplementedException(
        `Sending WhatsApp messages to ${to} is not yet implemented`,
      ),
    );
  }
}
