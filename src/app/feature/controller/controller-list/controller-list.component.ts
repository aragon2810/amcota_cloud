import { Component, effect, inject, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Controller } from '../model/controller.model';
import { PageModel } from '../../../shared/model/page.model';
import { Subject } from 'rxjs';
import { InstallationState } from '../../installation/state/installation-state';
import { select, Store } from '@ngxs/store';
import {  LoadControllers } from '../state/controller-actions';
import { ControllerService } from '../services/controller.service';
import { MatDialog } from '@angular/material/dialog';
import { VncDialogComponent } from '../vnc-dialog/vnc-dialog.component';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';
import { ControllerState } from '../state/controller-state';
import { Table } from 'primeng/table';
import { Licence } from '../../license/model/license.model';
import { LicenseService } from '../../license/services/license.service';


@Component({
  selector: 'app-controller-list',
  templateUrl: './controller-list.component.html',
  styleUrl: './controller-list.component.css'
})
export class ControllerListComponent {

  @ViewChild('dt') dt: Table;
  readonly dialog = inject(MatDialog);


	//*variabili globali
	controllers          : Controller[] = []
  allControllers       : Controller[] = [];  //lista controller associati all'installazione
	pageModel            : PageModel     = new PageModel();
  licensed             : Licence[] = []
  licenceUsed          : any[] = []

	//*per distruggere il componente
	destroy$ : Subject<void>  = new Subject<void>();

	//*signal che recupera l'installazione selezionata
	selectedInstallation = select(InstallationState.getSelected);


	//*signal di selezione lista controller associati all'installazione
	controllerList = select(ControllerState.getControllerList);

	constructor(
		protected store : Store,
		protected router: Router,
    private controllerService : ControllerService,
    private licenceService: LicenseService
	){
		effect(() => {
			//se è stato caricata la lista dei controller associati all'installazione
      this.getAllControllers()
      this.getAllLicences();

      if(this.controllerList()){

				this.controllers = this.controllerList().list;
        this.allControllers = [...this.controllers]; // salva la lista originale
			}
		},
    {
      allowSignalWrites: true,
    }
    );
	}

	async ngOnInit() {
		//assegnazione all'html della lista controller
    //this.loadControllerList();
	}

	async ngOnDestroy() {
		this.destroy$.next();
		this.destroy$.complete();
	}

	/**
	 * Funzione che esegue la richiesta del caricamento dei controller associati a una installazione.
	 * La funzione imposta un filtro sull'installazione e un fetching limite di 10 controller.
	 */
	protected async loadControllerList(): Promise<void> {
		//prima chiamata
		// this.pageModel.filterMap = {"installationId" : `${this.currentInstallation.id}`};
		this.pageModel.pageItems = 10000;
		this.store.dispatch(new LoadControllers(this.pageModel));
	}

  /**
   * funzione che stampa tutte le device
   * e cambia anche la formattazione delle date
   */
  public async getAllControllers(){
    const result = await this.controllerService.getList(this.pageModel);
    this.controllers = result.list;

    this.allControllers = [...this.controllers]


    this.controllers.forEach((ctrl : Controller) => {
      if(ctrl.startDate && ctrl.endDate && ctrl.enabled == true){
        const startDate = new Date(ctrl.startDate);
        const endDate = new Date(ctrl.endDate);
      }
    });
  }


      /**
   * Funzione che popola la tabella e aggiusta il formato della data
   */
      public async getAllLicences() {
        const result = await this.licenceService.getList(this.pageModel);
        this.licensed = result.list;

        // console.log(this.licensed)
      }

  /**
   * Funzione per fare logout
   */
  public logoutUser() {
    this.router.navigate(['']);
  }

  /**
   *funzione per la ricerca dell'installazione
   */
   applyGlobalFilter(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.dt.filterGlobal(inputElement.value, 'contains');
  }

  /**
   * Funzione per la VNC
   **/
  public openVNCDialog(rowController: Controller){
    this.dialog.open(VncDialogComponent, {data: rowController, disableClose:true})
  }

  /**
   *Funzione per aprire il dialog per la modifca di un device
   */

  public async openDialog(controller: Controller) {
    const dialogRef = this.dialog.open(EditDialogComponent, { data: controller, disableClose:true });

    dialogRef.afterClosed().subscribe((updatedController: Controller) => {
      if (updatedController) {
        const index = this.controllers.findIndex(ctrl => ctrl.id === updatedController.id);

        if (index !== -1) {
          this.controllers[index] = updatedController;
        }
      }
    });
  }
}
