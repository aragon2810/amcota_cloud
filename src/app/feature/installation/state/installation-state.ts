import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { InstallationService } from '../services/installation.service';
import { ClearInstallations, DeleteInstallation, InsertInstallation, LoadInstallations, SelectInstallation, UpdateInstallation } from './installation-actions';
import { Installation } from '../model/installation.model';
import { ItemModel } from '../../../shared/model/item.model';


export class InstallationStateModel {
	installation? : ItemModel<Installation>;
	selected!     : Installation;
}

@State<InstallationStateModel>({
	name: 'installationState',
	defaults: new InstallationStateModel()
})
@Injectable()
export class InstallationState {
  	constructor(
    	protected installationService: InstallationService
	) { }

	@Action(LoadInstallations)
	async loadInstallations(ctx: StateContext<InstallationStateModel>, action: LoadInstallations): Promise<any> {
		const Installation = await this.installationService.getList(action.payload);
		ctx.patchState({ installation: Installation, selected: undefined });
 	}

	@Selector()
	static getInstallationList(state: InstallationStateModel): ItemModel<Installation> | undefined {
		return state.installation;
	}

	@Action(ClearInstallations)
	async clearInstallations(ctx: StateContext<InstallationStateModel>, action: ClearInstallations): Promise<any> {
		ctx.patchState({ installation: undefined });
	}

	@Action(SelectInstallation)
	selectInstallation(ctx: StateContext<InstallationStateModel>, action: SelectInstallation): any {
		ctx.patchState({ selected: action.payload });
	}

  @Action(UpdateInstallation)
  async updateInstallation(ctx: StateContext<InstallationStateModel>, action: UpdateInstallation): Promise<any>{
    const updatedInstallation = action.payload;
    const result = await this.installationService.update(updatedInstallation)

    if(result.isSuccess){
      const state = ctx.getState()
      const updatedState = {...state, selected : updatedInstallation}
      ctx.patchState(updatedState)
    }
  }

//   @Action(UpdateInstallation)
// async updateInstallation(ctx: StateContext<InstallationStateModel>, action: UpdateInstallation): Promise<any> {
//   const updatedInstallation = action.payload;
//   const result = await this.installationService.update(updatedInstallation);

//   if (result.isSuccess) {
//     const state = ctx.getState();
//     const updatedInstallations = state.installation.list.map(installation =>
//       installation.id === updatedInstallation.id ? updatedInstallation : installation
//     );

//     // Update the list of installations and the selected installation
//     ctx.patchState({
//       ...updatedInstallations,
//       selected: updatedInstallation,
//     });
//   }
// }


  @Action(InsertInstallation)
  async insertInstallation(ctx: StateContext<InstallationStateModel>, action: InsertInstallation): Promise<any>{
    //write the code for inserting a new installation
    const insertedInstallation = action.payload;
    const result = await this.installationService.insert(insertedInstallation)

    if(result.isSuccess){
      const state = ctx.getState()
      const updatedState = {...state, selected : insertedInstallation}
      ctx.patchState(updatedState)
    }
  }


  @Action(DeleteInstallation)
  async deleteInstallation(ctx: StateContext<InstallationStateModel>, action: DeleteInstallation): Promise<any>{
    //write the code for inserting a new installation
    const deletedInstallation = action.payload;
    const result = await this.installationService.delete(deletedInstallation.id)

    if(result.isSuccess){
      const state = ctx.getState()
      const updatedState = {...state, selected : deletedInstallation}
      ctx.patchState(updatedState)
    }
  }



	@Selector()
	static getSelected(state: InstallationStateModel): Installation | undefined {
		return state.selected;
	}

}
