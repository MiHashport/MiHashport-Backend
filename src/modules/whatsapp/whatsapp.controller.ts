import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import type { WhatsAppWebhookPayload } from './dto/webhook-payload.dto';
import { WhatsappService } from './whatsapp.service';

@Controller('whatsapp/webhook')
export class WhatsappController {
  constructor(private readonly whatsappService: WhatsappService) {}

  @Get()
  verify(
    @Query('hub.mode') mode: string,
    @Query('hub.verify_token') token: string,
    @Query('hub.challenge') challenge: string,
  ): string {
    return this.whatsappService.verifyWebhook(mode, token, challenge);
  }

  @Post()
  receive(@Body() payload: WhatsAppWebhookPayload) {
    return this.whatsappService.parseIncomingMessages(payload);
  }
}
