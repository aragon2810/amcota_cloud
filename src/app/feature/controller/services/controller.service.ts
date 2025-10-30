import { environment } from './../../../../environments/environment.development';
import { Injectable } from '@angular/core';
import { BaseService } from '../../../shared/base/base.service';
import { Controller } from '../model/controller.model';
import { HttpClient } from '@angular/common/http';
import { plainToInstance } from 'class-transformer';
import { catchError, Observable, throwError } from 'rxjs';
import { VNC } from '../model/vnc.model';
import { WsResp } from '../../../shared/model/wsresp.model';

@Injectable({
  providedIn: 'root'
})
export class ControllerService extends BaseService<Controller, number>{
  protected override getPath(): string {
    return 'controller';
 }

 constructor(http: HttpClient) {
    super(http);
 }

 protected plainToInstance(item: Controller | Controller[]): Controller | Controller[]  {
    return plainToInstance(Controller, item);
 }




//CREAZIONE DELLA VNC
  public startVNC(controllerID : number, scaleValue:number): Observable<VNC>{
    let url = `${environment.baseUrl}/${this.getPath()}/${controllerID}/start-vnc?scale=${scaleValue}`;

    // console.log("URL VNC", url, controllerID);
    return <Observable<VNC>>this.http
    .post(url, null)
    // .pipe(catchError((e: any) => throwError(e)));
  }

  public stopVNC(controllerID : number): Observable<VNC>{
    let url = `${environment.baseUrl}/${this.getPath()}/${controllerID}/stop-vnc`;
    //console.log("URL VNC", url);

    return <Observable<VNC>>this.http
    .post(url, null)
    // .pipe(catchError((e: any) => throwError(e)));
  }

  public startAutoLicence(licenseName: string, licenseCode: string, startDate: Date | string, stopDate: Date | string, controllerID: number):Observable<WsResp<any>>{
    const url = `${environment.baseUrl}/license`;
    const body = {
      "name": licenseName,
      "code": licenseCode,
      "startDate": startDate,
      "endDate": stopDate,
      "controllerId": controllerID
    }
    return <Observable<WsResp<any>>>this.http.post(url, body).pipe(catchError((e: any) => throwError(() => e)));
  }
}
