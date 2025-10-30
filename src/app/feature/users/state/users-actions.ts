import { PageModel } from "../../../shared/model/page.model";
import { AppUser } from "../model/app-user.model";



export class LoadUsers {
  static readonly type = '[User] Load';
  constructor(public payload: PageModel) {}
}

export class ClearUsers {
  static readonly type = '[User] Clear';
}

export class SelectUser {
  static readonly type = '[User] Select';
  constructor(public payload: AppUser) {}
}

export class InsertUser {
  static readonly type = '[User] Insert';
  constructor(public payload: AppUser) {}
}

export class UpdateUser {
  static readonly type = '[User] Update';
  constructor(public payload: AppUser) {}
}

export class DeleteUser {
  static readonly type = '[User] Delete';
  constructor(public payload: AppUser) {}
}



