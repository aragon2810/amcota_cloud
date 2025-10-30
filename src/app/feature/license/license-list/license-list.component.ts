import { StorageOption } from '@ngxs/storage-plugin';
import { Component, effect, ViewChild } from '@angular/core';
import { Licence } from '../model/license.model';
import { PageModel } from '../../../shared/model/page.model';
import { LicenceState } from '../state/licence-state';
import { select, Store } from '@ngxs/store';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { LicenseService } from '../services/license.service';
import { LoadLicences } from '../state/licence-actions';
import { Table } from 'primeng/table';

@Component({
  selector: 'app-license-list',
  templateUrl: './license-list.component.html',
  styleUrl: './license-list.component.css',
})
export class LicenseListComponent {
  @ViewChild('dt') dt: Table;

  licence        : Licence[] = [];
  allLicense     : Licence[] = [];
  pageModel      : PageModel = new PageModel();

  licenceUsed: any[] = []
  licenceAvailable: [] = []

  //*signal selezione lista installazioni
  licenceList = select(LicenceState.getLicenceList);

  //*per distruggere il componente
  destroy$: Subject<void> = new Subject<void>();

  constructor(
    protected store: Store,
    protected router: Router,
    private licenceService: LicenseService
  ) {
    effect(
      () => {
        this.getAllLicences();
      },
      {
        allowSignalWrites: true,
      }
    );
  }

  ngOnInit() {
    this.loadLicenceList();
  }

  protected async loadLicenceList(): Promise<void> {
    this.pageModel.pageItems = 10000;
    this.store.dispatch(new LoadLicences(this.pageModel));
  }

  /**
   * Funzione che popola la tabella e aggiusta il formato della data
   */
  public async getAllLicences() {
    const result = await this.licenceService.getList(this.pageModel);
    this.licence = result.list;

    this.allLicense = [...this.licence];

    this.licence.forEach((licence : Licence) => {

      if(licence.startDate && licence.endDate){
        const startDate = new Date(licence.startDate);
        const endDate = new Date(licence.endDate);

        const formattedStartDate = startDate.toLocaleDateString('it-IT');
        const formattedEndtDate = startDate.toLocaleDateString('it-IT');

        licence.startDate = formattedStartDate;
        licence.endDate = formattedEndtDate

        if(licence.controllerId){
          this.licenceUsed.push(licence.controllerId)
        }

      }
    })
  }

  /**
   *Funzione per filtrare e trovare un utente specifico
   */

   applyGlobalFilter(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.dt.filterGlobal(inputElement.value, 'contains');
  }
}
