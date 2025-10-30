import { PageModel } from "../../../shared/model/page.model";
import { Licence } from "../model/license.model";




export class LoadLicences {
  static readonly type = '[Licence] Load';
  constructor(public payload: PageModel) {}
}

export class ClearLicence{
  static readonly type = '[Licence] Clear';
}

export class SelectLicence{
  static readonly type = '[Licence] Select';
  constructor(public payload: Licence) {}
}

export class InsertLicence{
  static readonly type = '[Licence] Insert';
  constructor(public payload: Licence) {}
}

export class UpdateLicence {
  static readonly type = '[Licence] Update';
  constructor(public payload: Licence) {}
}

export class DeleteLicence {
  static readonly type = '[Licence] Delete';
  constructor(public payload: Licence) {}
}


