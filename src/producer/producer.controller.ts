import { Controller, Get } from '@nestjs/common';
import { ProducerService } from './producer.service';

@Controller('producer')
export class ProducerController {
    constructor(
        private readonly producerService:ProducerService
    ){}


    @Get('send')
    sendMessage(){
        const user  =  this.producerService.send()
        return {
            message:"add User succuss",
            data:user
        }
    }
}
