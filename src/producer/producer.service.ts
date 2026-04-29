import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class ProducerService {
    constructor(
        @Inject('RABBITMQ_SERVICE')
        private client: ClientProxy,
    ) { }



    send() {

        const user ={
            id: '898',
            email: 'test@test.com'
        }

        this.client.emit('user.created',user)


        return user
    }
}
