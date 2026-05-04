import { Inject, Injectable } from "@nestjs/common";
import { CreateReservaDto } from "../dto/create-reserva.dto";
import { Reserva } from "../domain/reserva.entity";
import type { ReservaRepository } from "../repository/reserva.repository";
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CreateReservaUseCase{
    constructor(
        @Inject('ReservaRepository')
        private readonly reservaRepository:ReservaRepository){}
    async execute(dto: CreateReservaDto): Promise<Reserva | string>{
        const reserva = new Reserva(
            uuidv4(),
            dto.nombre,
            dto.sillas,
            dto.franjaId
        );

        const capacidad = await this.reservaRepository.getCapacidad(dto.franjaId);

        if (capacidad.disponible >= dto.sillas){
            return this.reservaRepository.save(reserva);
        }

        reserva.pasarPendiente();
        await this.reservaRepository.guardarLista(reserva);

        return 'agregado a lista de espera'


    }

}