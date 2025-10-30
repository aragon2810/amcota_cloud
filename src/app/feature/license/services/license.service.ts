import { Injectable } from '@angular/core';
import { BaseService } from '../../../shared/base/base.service';
import { HttpClient } from '@angular/common/http';
import { plainToInstance } from 'class-transformer';
import { Licence } from '../model/license.model';

@Injectable({
  providedIn: 'root'
})
export class LicenseService extends BaseService<Licence, number>{
  protected override getPath(): string {
    return 'license';
}

constructor(http: HttpClient) {
    super(http);
}

protected plainToInstance(item: Licence | Licence[]): Licence | Licence[] {
  return plainToInstance(Licence, item);
}
}
