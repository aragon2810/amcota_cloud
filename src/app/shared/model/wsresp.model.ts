export interface ValidationErrorMap {
    [name: string]: string;
 }

 export interface FilterMap {
    [name: string]: string;
 }

export class WsResp<MODEL> {

    validationErrorList?: ValidationErrorMap;
    code?: number;
    message?: string;
    errCode?: string;
    lastId?: any;

    data?: MODEL;

    constructor(code?: number, msg?: string) {
        this.code = code;
        this.message = msg;
    }

    public get isSuccess(): boolean {
        return (0 === this.code);
    }

}