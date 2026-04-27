import { Module } from '@nestjs/common';
import { ProducerController } from './producer.controller';
import { ProducerService } from './producer.service';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports:[
    ClientsModule.register([
      {
        name:'RABBITMQ_SERVICE',
        transport:Transport.RMQ,
        options:{
          urls:['amqp://localhost:5672'],
          queue:'test_queue',

        }
      }
    ])
  ],
  controllers: [ProducerController],
  providers: [ProducerService]
})
export class ProducerModule {}
