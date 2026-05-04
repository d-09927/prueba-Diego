# Backend Reservas

Backend desarrollado con NestJS usando arquitectura hexagonal.

---

##  Descripción

Este sistema permite crear reservas.

- Si hay capacidad disponible → la reserva se confirma  
- Si no hay capacidad → se envía a lista de espera  

---

##  Tecnologías

- NestJS
- TypeScript
- Node.js

---

## Arquitectura

Se implementó arquitectura hexagonal:

- Controller → recibe peticiones HTTP  
- DTO → valida datos de entrada  
- UseCase → ejecuta la lógica  
- Domain → reglas del negocio  
- Repository → contrato de acceso a datos  
- Infrastructure → implementación de persistencia  

---

##  Endpoint

### POST /reservas

Crear una reserva

Ejemplo:

```json
{
  "nombre": "Juan",
  "sillas": 2,
  "franjaId": "123"
}