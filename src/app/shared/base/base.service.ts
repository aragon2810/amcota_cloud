import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";

import { map } from 'rxjs/operators';
import { instanceToPlain } from 'class-transformer';
import { BaseModel } from "../model/base-model";
import { PageModel } from "../model/page.model";
import { Helper } from "../utils/helper";
import { ItemModel } from "../model/item.model";
import { DropdownModel } from "../model/dropdown.model";
import { WsResp } from "../model/wsresp.model";
import { environment } from "../../../environments/environment";

export abstract class BaseService<MODEL extends BaseModel<ID>, ID> {

   protected constructor(protected http: HttpClient) { // dpendency injection
   }

   protected abstract getPath(): string;

   protected abstract plainToInstance(body: MODEL | MODEL[] | null): MODEL | MODEL[];

   buildUrl(pathSuffix: string = '', paramMap: Map<string, string> | undefined = undefined): string {
      const partialUrl = `${environment.baseUrl}/${pathSuffix}`;
      return Helper.paramMapToUrl(partialUrl, paramMap);
   }


   /**
    * Funzione che esegue una certa chiamata al server
    * @param pageModel contiene la `filterMap` ovvero la mappa dei filtri di ricerca, il `pageItems` cioè quanti items per pagina al massimo 
    * il backend ritorna, la `pageStart` ovvero da quale gruppo di items partire, e la `queryString` che è la stringa che accorpa i campi 
    * precedenti per poi accodarli alla url.
    * @returns una promise che, se portata a termine, fornisce una risposta dal server (sotto forma di ItemModel). Il backend ritorna
    * il conto totale delle pagine nell'header http `X-Total-Count` e la lista di itemModel. Poi si andrà a riempire una struttura contenente
    * la lista di items e il total count.
    */
   public getList(pageModel: PageModel): Promise<ItemModel<MODEL>> {
      const url = this.buildUrl(`${this.getPath()}${pageModel.queryString}`);
      return firstValueFrom(this.http.get<MODEL[]>(url, { observe: 'response' }).pipe(
         map(data => new ItemModel<MODEL>(
            this.plainToInstance(data.body) as MODEL[],
            +(data.headers.get('X-Total-Count') ?? '0')
         ))
      ));
   }

   async findById(id: ID, paramMap: Map<string, string> | undefined = undefined): Promise<MODEL> {
      return this.plainToInstance(await firstValueFrom(this.http.get<MODEL>(this.buildUrl(`${this.getPath()}/${id}`, paramMap)))) as MODEL;
   }

   protected retResp(wsResp: WsResp<MODEL>): WsResp<MODEL> {
      wsResp.data = wsResp.data ? this.plainToInstance(wsResp.data) as MODEL : wsResp.data;
      return wsResp;
   }

   async insert(body: MODEL): Promise<WsResp<MODEL>> {
      const res = await firstValueFrom(this.http.post<WsResp<MODEL>>(this.buildUrl(this.getPath()), instanceToPlain(body)));
      return this.retResp(res);
   }

   async update(body: MODEL): Promise<WsResp<MODEL>> {
      const res = await firstValueFrom(this.http.put<WsResp<MODEL>>(this.buildUrl(this.getPath()+`/${body.id}`), instanceToPlain(body)));
      return this.retResp(res);
   }

   async save(item: MODEL, patch = false): Promise<WsResp<MODEL>> {
      if (item.id) {
         if (patch) {
            return this.patch(item);
         } else {
            return this.update(item);
         }
      } else {
         return this.insert(item);
      }
   }

   async patch(body: MODEL): Promise<WsResp<MODEL>> {
      const res = await firstValueFrom(this.http.patch<WsResp<MODEL>>
         (this.buildUrl(`${this.getPath()}/${body.id}`), instanceToPlain(body)));
      return this.retResp(res);
   }


   async delete(id: ID): Promise<WsResp<void>> {
      return await firstValueFrom(this.http.delete<WsResp<void>>(this.buildUrl(`${this.getPath()}/${id}`), {}));
   }

   async getDropdown(dropdown: string | undefined = undefined): Promise<DropdownModel[]> {
      dropdown = !dropdown || dropdown.startsWith('/') ? dropdown : `/${dropdown}`;
      return await firstValueFrom(this.http.get<DropdownModel[]>(this.buildUrl(`${this.getPath()}/dropdown${dropdown ?? ''}`)));
   }
}
