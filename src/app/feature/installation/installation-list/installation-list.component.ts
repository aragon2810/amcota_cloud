import { Component, OnInit, OnDestroy, effect, inject, ViewChild } from '@angular/core';
import { Store, select } from '@ngxs/store';
import { Installation } from '../model/installation.model';
import { LoadInstallations, SelectInstallation } from '../state/installation-actions';
import { PageModel } from '../../../shared/model/page.model';
import { Subject } from 'rxjs';
import { InstallationState } from '../state/installation-state';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { InstallationDialogComponent } from '../installation-dialog/installation-dialog.component';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';
import { Table } from 'primeng/table';



@Component({
	selector: 'app-installation-list',
	templateUrl: './installation-list.component.html',
	styleUrl: './installation-list.component.css'
})
export class InstallationListComponent implements OnInit, OnDestroy{
  @ViewChild('dt') dt: Table;

  readonly dialog = inject(MatDialog);

	//*variabili locali
  installations : Installation[] = [];
  allInstallations: Installation[] = [];
	pageModel     : PageModel      = new PageModel();

  totalAlarms = 0
  totalOfflines = 0

	//*per distruggere il componente
	destroy$ : Subject<void>  = new Subject<void>();

	//*signal selezione lista installazioni
	installationList = select(InstallationState.getInstallationList);

	constructor(
		protected store : Store,
		protected router: Router
	){
		effect(() => {
			//se è stata caricata la lista installazioni, riempi il vettore installazioni
			if(this.installationList()){

				this.installations = this.installationList().list;
        this.allInstallations = [...this.installations]; // salva la lista originale

        this.getAlarms()
			}


			//se c'è una sola installazione, fai redirect al controller list
			if(this.installations.length == 1){
				this.moveToControllerList(this.installations[0]);
			}
		},{
			allowSignalWrites : true
		});
	}

	async ngOnInit(){
    //*RICORDARSI DI COMMENTARE QUESTA RIGA
    this.loadInstallationList();

	}

	ngOnDestroy(): void{
		this.destroy$.complete();

	}


	/**
	 * Funzione che carica l'elenco delle installazioni associate all'utente autenticato.
    * - `caso m>1 installazioni : n>1 controller per installazione  ->  occorre gestire ogni installazione separatamente`;
    * - `caso m=1 installazione : n>1 controller per installazione  ->  reindirizzare sull'elenco controller di quella installazione`;
    * - `caso m=1 installazione : n=1 controller per installazione  ->  reindirizzare sull'unico controller in quella installazione`.
	 */
   protected async loadInstallationList(): Promise<void>{
		this.store.dispatch(new LoadInstallations(this.pageModel));
	}


	/**
	 * Funzione che legge il numero di cotntroller associati ad una installazione.
	 * Viene settato il campo `[disabled]` del bottone.
	 * @param currentInstallation l'installazione di cui verificare il numero di controller
	 * @returns `true` se `numController = 0` altrimenti `false`.
	 */
	protected isInstallationEmpty(currentInstallation: Installation): boolean{
		return currentInstallation.numController == 0;
	}


	/**
	 * Funzione che cambia pagina verso l'elenco dei controller contenuti in una installazione.
	 * Agisce:
	 * - al click del
	 * ```html
	 * <button>
	 * ```
	 * nel caso `m>1 installazione`;
	 * - per redirect diretto nel caso `m=1 installazione`;
	 *
	 * e rimanda agli `n>=1 controller`.
	 * @param selectedInstallation l'installation da cui caricare l'elenco controller
	 */
	protected moveToControllerList(selectedInstallation: Installation){
		this.store.dispatch(new SelectInstallation(selectedInstallation));
		//this.router.navigate(['controller'])
	}

  /**
   *funzione per la ricerca dell'installazione
   */
   applyGlobalFilter(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.dt.filterGlobal(inputElement.value, 'contains');
  }

  /**
   * funzione per trovare quanti installations sono in allarme
   */
  public getAlarms(){
    this.totalAlarms = 0;
    this.totalOfflines = 0;

    this.allInstallations.forEach(instNum => {
      this.totalAlarms   += Number(instNum.numAlarm)
      this.totalOfflines += Number(instNum.numDisconnected)
    })
  }

    /**
   * funzione per aprire il dialog
   */
    public openDialog() {
      const dialogRef = this.dialog.open(InstallationDialogComponent, {disableClose:true});

      dialogRef.afterClosed().subscribe((savedInstallation: any) => {
        if(savedInstallation) {
          this.loadInstallationList()
        }
        else {
          console.log("Installation not saved or cancelled.");
        }
      });
    }



  public openEditDialog(installation: Installation) {
    const dialogRef = this.dialog.open(EditDialogComponent, { data: installation, disableClose:true});

    dialogRef.afterClosed().subscribe((updatedInstallation: Installation) => {
      if (updatedInstallation) {
        this.loadInstallationList()
      }
    });
  }
}

