export class DropdownModel {
    constructor(public value: string, public label: string) {}
}

export interface DropdownMap {
    [name: string]: DropdownModel[];
 }