export class Reserva{
    public estado: 'confirmada' | 'pendiente' = 'confirmada';

    constructor(
        public id: string,
        public nombre: string,
        public silla: number,
        public franjaId: string
    ){
        if (!nombre || nombre.trim().length==0){
            throw new Error ('el nombre es obligatorio')
        }

        if (silla <=0){
            throw new Error ('sillas invalidas')
        }
    }
    pasarPendiente(){
        this.estado = 'pendiente';
    }

}