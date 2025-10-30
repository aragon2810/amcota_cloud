import { AppUser } from '../model/app-user.model';
import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { ItemModel } from '../../../shared/model/item.model';
import { AppUserService } from '../services/app-user.service';
import { ClearUsers, LoadUsers, SelectUser, UpdateUser, DeleteUser, InsertUser } from './users-actions';




export class UsersStateModel {
  user?: ItemModel<AppUser>;
  selected?: AppUser;
}

@State<UsersStateModel>({
	name: 'userState',
	defaults: new UsersStateModel()
})

@Injectable()
export class UsersState {
  	constructor(
    	protected usersService: AppUserService
	) { }

	@Action(LoadUsers)
	async loadAllUsers(ctx: StateContext<UsersStateModel>, action: LoadUsers): Promise<any> {
		const User = await this.usersService.getList(action.payload);
		ctx.patchState({ user: User, selected: undefined });
 	}

	@Selector()
	static getUsersList(state: UsersStateModel): ItemModel<AppUser> | undefined {
		return state.user;
	}

	@Action(ClearUsers)
	async clearUsers(ctx: StateContext<UsersStateModel>, action: ClearUsers): Promise<any> {
		ctx.patchState({ user: undefined });
	}

	@Action(SelectUser)
	selectUser(ctx: StateContext<UsersStateModel>, action: SelectUser): any {
		ctx.patchState({ selected: action.payload });
	}


  @Action(UpdateUser)
  async updateUser(ctx: StateContext<UsersStateModel>, action: UpdateUser): Promise<any>{
    const updatedUser = action.payload;
    const result = await this.usersService.update(updatedUser)

    if(result.isSuccess){
      const state = ctx.getState()
      const updatedState = {...state, selected : updatedUser}
      ctx.patchState(updatedState)
    }
  }


  @Action(DeleteUser)
  async deleteUser(ctx: StateContext<UsersStateModel>, action: DeleteUser): Promise<any>{
    const deletedUser = action.payload;
    const result = await this.usersService.delete(deletedUser.id)

    if(result.isSuccess){
      const state = ctx.getState()
      const updatedState = state.user.list.filter(user => user.id !== deletedUser.id)

      ctx.patchState({
        user: {
          ...state.user,
          list: updatedState
        }
      });
    }
  }

  @Action(InsertUser)
  async insertUser(ctx: StateContext<UsersStateModel>, action: InsertUser): Promise<any>{
    //write the code for inserting a new installation
    const insertedUser = action.payload;
    const result = await this.usersService.save(insertedUser)

    if(result.isSuccess){
      const state = ctx.getState()
      const updatedState = {...state, selected : insertedUser}
      ctx.patchState(updatedState)
    }
  }


	@Selector()
	static getSelected(state: UsersStateModel): AppUser | undefined {
		return state.selected;
	}

}
