import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from '../../../shared/base/base.service';
import { AppUser } from '../model/app-user.model';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { firstValueFrom } from 'rxjs';
import { WsResp } from '../../../shared/model/wsresp.model';

@Injectable({
  providedIn: 'root'
})
export class AppUserService extends BaseService<AppUser, number>{
  protected override getPath(): string {
      return 'appuser';
  }

  constructor(http: HttpClient) {
      super(http);
  }

  protected plainToInstance(item: AppUser | AppUser[]): AppUser | AppUser[] {
    return plainToInstance(AppUser, item);
  }

  override async update(user: AppUser): Promise<WsResp<AppUser>> {
    const loggedProfileName = localStorage.getItem('profileName')

    if(loggedProfileName == "MASTER"){
      return super.update(user);
    }else{
      const url = this.buildUrl(`auth/update-user`);
      const res = await firstValueFrom(
        this.http.post<WsResp<AppUser>>(url, instanceToPlain(user))
      );
      return this.retResp(res);
    }
  }
}
