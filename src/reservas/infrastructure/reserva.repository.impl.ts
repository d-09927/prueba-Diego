import { Injectable } from "@nestjs/common";
import { ReservaRepository } from "../repository/reserva.repository";
import { Reserva } from "../domain/reserva.entity";


@Injectable()

export class ReservaRepositoryImpl implements ReservaRepository{
    private reservas: Reserva[]=[];

    async save(reserva: Reserva): Promise<Reserva>{
        this.reservas.push(reserva);
        return reserva;
    }

    async getCapacidad(franjaId: string): Promise<{ disponible: number; }> {
        return {disponible: 5};
    }

    async guardarLista(reserva: Reserva): Promise<void> {
        console.log('en lista de espera:', reserva.nombre);
    }
}