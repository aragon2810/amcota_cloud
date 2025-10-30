import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { firstValueFrom } from "rxjs";

import { DropdownModel } from "../model/dropdown.model";
import { environment } from "../../../environments/environment";

@Injectable({providedIn: 'root'})
export class DropdownService {
    baseUrl = `${environment.apiUrl}/api/teacher`;

    constructor(
        protected http: HttpClient) {
    }
    public async dropdown(path: string): Promise<DropdownModel[]> {
        return firstValueFrom(this.http.get<DropdownModel[]>(`${environment.apiUrl}/api/${path}/dropdown`));
    }
}