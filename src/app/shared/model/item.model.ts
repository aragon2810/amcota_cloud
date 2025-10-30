export class ItemModel<T> {
    constructor(public list: T[], public totalCount: number) {
    }
}