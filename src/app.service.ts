import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getInfo(): { name: string; description: string } {
    return {
      name: 'MiHashport Backend',
      description:
        'Chat. Build. Pay. On Stellar. Send, receive, swap, and deploy contracts — all inside WhatsApp.',
    };
  }
}
