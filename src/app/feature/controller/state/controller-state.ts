import { inject, Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { ItemModel } from '../../../shared/model/item.model';
import { Controller } from '../model/controller.model';
import { ClearControllers, LoadControllers, SelectController, UpdateController } from './controller-actions';
import { InputGroup } from '../../../shared/model/input-group';
// import { RealtimeDataArray, RealtimeDataClimatic, RealtimeDataIncubator, RealtimeDataStorage } from '../../model/realtime-data.model';
// import { EventsClimatic, EventsIncubator, EventsStorage, RealtimeEventsArray } from '../../model/realtime-events.model';
// import { ChartData, ChartDataInfo } from '../../model/chart-data.model';
import { ControllerService } from '../services/controller.service';


export class ControllerStateModel {
   controller?     : ItemModel<Controller> ;
   selected?       : Controller;
}

@State<ControllerStateModel>({
   name: 'ControllerState',
   defaults: new ControllerStateModel()
})
@Injectable()
export class ControllerState {
   constructor(
      public ControllerService: ControllerService
   ) { }

   @Action(LoadControllers)
   async loadControllers(ctx: StateContext<ControllerStateModel>, action: LoadControllers): Promise<any> {
      //pulire la lista controller prima di effettuare la chiamata
      ctx.patchState({ controller   : undefined });
      //effettua la chiamata
		  const Controller = await this.ControllerService.getList(action.payload);
		  ctx.patchState({ controller: Controller, selected: undefined });

      // console.log("controller : ", Controller)
   }

   @Selector()
   static getControllerList(state: ControllerStateModel): ItemModel<Controller> | undefined{
      return state.controller;
   }

   @Action(ClearControllers)
   async clearControllers(ctx: StateContext<ControllerStateModel>, action: ClearControllers): Promise<any> {
      ctx.patchState({ controller   : undefined });
   }

   @Action(SelectController)
   selectController(ctx: StateContext<ControllerStateModel>, action: SelectController): any {
      ctx.patchState({ selected : action.payload });
   }

   @Action(UpdateController)
    async updateController(ctx: StateContext<ControllerStateModel>, action: UpdateController): Promise<any>{
      const updatedController = action.payload;
      const result = await this.ControllerService.update(updatedController)

      if(result.isSuccess){
        const state = ctx.getState()
        const updatedState = {...state, selected : updatedController}
        ctx.patchState(updatedState)
      }
    }


   @Selector()
   static getSelected(state: ControllerStateModel): Controller | undefined {
      return state.selected;
   }

}
