import { promises } from "dns";
import { Reserva } from "../domain/reserva.entity";

export interface ReservaRepository{
    save(reserva:Reserva): Promise<Reserva>;
    getCapacidad(franjaId: string): Promise<{disponible: number}>;
    guardarLista(reserva:Reserva): Promise<void>;
}