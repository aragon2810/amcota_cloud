import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { ItemModel } from '../../../shared/model/item.model';
import { Licence } from '../model/license.model';
import { LicenseService } from '../services/license.service';
import { ClearLicence, LoadLicences, SelectLicence } from './licence-actions';




export class LicenceStateModel {
  licence?: ItemModel<Licence>;
  selected?: Licence;
}

@State<LicenceStateModel>({
	name: 'licenceState',
	defaults: new LicenceStateModel()
})

@Injectable()
export class LicenceState {
  	constructor(
    	protected licenceService: LicenseService
	) { }

	@Action(LoadLicences)
	async loadAllLicences(ctx: StateContext<LicenceStateModel>, action: LoadLicences): Promise<any> {
		const Licence = await this.licenceService.getList(action.payload);
		ctx.patchState({ licence: Licence, selected: undefined });
 	}

	@Selector()
	static getLicenceList(state: LicenceStateModel): ItemModel<Licence> | undefined {
		return state.licence;
	}

	@Action(ClearLicence)
	async clearLicence(ctx: StateContext<LicenceStateModel>, action: ClearLicence): Promise<any> {
		ctx.patchState({ licence: undefined });
	}

	@Action(SelectLicence)
	selectLicence(ctx: StateContext<LicenceStateModel>, action: SelectLicence): any {
		ctx.patchState({ selected: action.payload });
	}

	@Selector()
	static getSelected(state: LicenceStateModel): Licence | undefined {
		return state.selected;
	}

}
