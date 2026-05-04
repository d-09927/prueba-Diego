import { Module } from '@nestjs/common';
import { ReservasController } from './reservas.controller';
import { CreateReservaUseCase } from './usecase/create-reserva.usecase';
import { ReservaRepository } from './repository/reserva.repository';
import { ReservaRepositoryImpl } from './infrastructure/reserva.repository.impl';

@Module({
    controllers: [ReservasController],
    providers: [
        CreateReservaUseCase,
        {
            provide: 'ReservaRepository',
            useClass: ReservaRepositoryImpl
        }
    ]
    
})
export class ReservasModule {}
