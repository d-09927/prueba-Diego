import { IsNotEmpty, IsNumber, IsString} from "class-validator";
import { Type } from "class-transformer";
export class CreateReservaDto {
    @IsString()
    @IsNotEmpty()
    readonly nombre: string

    @IsNumber()
    @Type()
    readonly sillas: number

    @IsString()
    readonly franjaId: string

}