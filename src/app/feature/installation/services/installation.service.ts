import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Installation } from '../model/installation.model';
import { BaseService } from '../../../shared/base/base.service';
import { plainToInstance } from 'class-transformer';

@Injectable({
   providedIn: 'root'
})
export class InstallationService extends BaseService<Installation, number> {
   protected override getPath(): string {
      return 'installation';
   }

   constructor(http: HttpClient) {
      super(http);
   }

   protected plainToInstance(item: Installation | Installation[]): Installation | Installation[] {
      return plainToInstance(Installation, item);
   }

}
