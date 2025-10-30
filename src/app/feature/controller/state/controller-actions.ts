import { PageModel } from "../../../shared/model/page.model";
import { Controller } from "../model/controller.model";


export class LoadControllers {
   static readonly type = '[Controller] Load';
   constructor(public payload: PageModel) {}
}

export class ClearControllers {
   static readonly type = '[Controller] Clear';
}

export class SelectController {
   static readonly type = '[Controller] Select';
   constructor(public payload: Controller) {}
}

export class InsertController {
   static readonly type = '[Controller] Insert';
   constructor(public payload: Controller) {}
}

export class UpdateController {
   static readonly type = '[Controller] Update';
   constructor(public payload: Controller) {}
}


export class DeleteController {
   static readonly type = '[Controller] Delete';
   constructor(public payload: Controller) {}
}
