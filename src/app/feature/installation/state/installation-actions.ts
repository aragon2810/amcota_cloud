import { PageModel } from "../../../shared/model/page.model";
import { Installation } from "../model/installation.model";


export class LoadInstallations {
    static readonly type = '[Installation] Load';
    constructor(public payload: PageModel) {}
}

export class ClearInstallations {
    static readonly type = '[Installation] Clear';
}

export class SelectInstallation {
    static readonly type = '[Installation] Select';
    constructor(public payload: Installation) {}
}

export class InsertInstallation {
    static readonly type = '[Installation] Insert';
    constructor(public payload: Installation) {}
}

export class UpdateInstallation {
    static readonly type = '[Installation] Update';
    constructor(public payload: Installation) {}
}

export class DeleteInstallation {
    static readonly type = '[Installation] Delete';
    constructor(public payload: Installation) {}
}
