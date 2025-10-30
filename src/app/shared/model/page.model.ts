import { FilterMap } from "./wsresp.model";
import { InputGroup } from "./input-group";

export class PageModel {
    filterMap : FilterMap    = {};
    inputList : InputGroup[] = [];
    pageStart = 1;
    pageItems = 1000;
    prefix?   : string;
    sort?     : string;

    public get queryString(): string {

        let url = `?pageItems=${this.pageItems}&pageStart=${this.pageStart}`;

        if (this.filterMap != null) {
            let paramCount = 0;
            for (const key in this.filterMap) {
                const value = this.filterMap[key];
                if (value) {
                    url += `&filterDict[${key}]=${value}`;
                }
            }
        }
        if (this.sort) {
            url += `&sort=${this.sort}`;
        }
        return url;
    }

    public get inputGroupList(): string {
        let inputListString = `?input_group_list=`

        this.inputList.forEach((i, count) => {
            inputListString += i.inputGroupCode;
            inputListString += `@D${i.deviceId}`;

            //se l'input group prevede la thing id, assegnala
            if(i.thingId) inputListString += `@T${i.thingId}`;

            /*se dobbiamo aggiungere alla stringa di ricerca più di un input group bisogna concatenarli 
            separandoli con una virgola: se c'è solo un input group la virgola non serve.*/
            if(count != this.inputList.length - 1) inputListString += ','

        });

        return inputListString;
    }

}
