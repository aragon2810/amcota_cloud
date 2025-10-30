/**
 * Classe `InputCode`.  
 * Identifica un *input_model_group* del db-Postgres.
 */
export class InputGroup {
   inputGroupCode! : string;
   deviceId!       : number;
   thingId?        : number;

   constructor(
     inputGroupCode : string,
     deviceId       : number,
     thingId?       : number
   ){
      this.inputGroupCode = inputGroupCode;
      this.deviceId       = deviceId;
      this.thingId        = thingId;
   }
}
