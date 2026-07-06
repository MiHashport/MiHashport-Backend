import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppConfig } from '../config/configuration';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<AppConfig>) => ({
        type: 'postgres',
        url: configService.get('database.url', { infer: true }),
        autoLoadEntities: true,
        synchronize: false,
        migrations: [__dirname + '/migrations/*.{js,ts}'],
      }),
    }),
  ],
})
export class DatabaseModule {}
