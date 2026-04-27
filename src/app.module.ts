import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProducerModule } from './producer/producer.module';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ProducerModule,
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
