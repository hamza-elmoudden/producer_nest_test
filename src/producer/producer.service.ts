import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class ProducerService {
    constructor(
        @Inject('RABBITMQ_SERVICE')
        private client: ClientProxy,
    ) { }



    send() {
        return this.client.emit('user.created', {
            id: '898',
            email: 'test@test.com'
        })
    }
}
