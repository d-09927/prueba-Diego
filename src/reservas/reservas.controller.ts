import { Post, Body, Controller } from '@nestjs/common';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { CreateReservaUseCase } from './usecase/create-reserva.usecase';

@Controller('reservas')
export class ReservasController {

    constructor(
        private readonly createReservaUseCase: CreateReservaUseCase

    ){}
    

    @Post()
    create(@Body() dto:CreateReservaDto){
        return this.createReservaUseCase.execute(dto);
    }


}
