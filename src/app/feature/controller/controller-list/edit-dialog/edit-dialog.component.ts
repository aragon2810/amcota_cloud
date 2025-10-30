import { FormControl, FormGroup } from '@angular/forms';
import { Component, effect, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Controller } from '../../model/controller.model';
import { PageModel } from '../../../../shared/model/page.model';
import { Store } from '@ngxs/store';
import { Router } from '@angular/router';
import { ControllerService } from '../../services/controller.service';
import { DeleteController, UpdateController } from '../../state/controller-actions';
import { InstallationService } from '../../../installation/services/installation.service';
import { Installation } from '../../../installation/model/installation.model';
import { formatDate } from '@angular/common';
import moment from 'moment';



@Component({
  selector: 'app-edit-dialog',
  templateUrl: './edit-dialog.component.html',
  styleUrl: './edit-dialog.component.css'
})
export class EditDialogComponent {
  readonly dialog = inject(MatDialog);


  installations : Installation[] = []

  pageModel   : PageModel     = new PageModel();
  licenceYears = [1,3,5]
  durataLicenza = 3
  toggle = false;
  activeLicense = "Licence duration (years): ";

  editForm = new FormGroup({
    name : new FormControl({
      value: this.controller.name,
      disabled: true,
    }),
    serialNumber : new FormControl(this.controller.serialNumber),
    description : new FormControl(this.controller.description),
    installationName : new FormControl(this.controller.installationName),
    note : new FormControl('')
  })

  constructor(
    @Inject(MAT_DIALOG_DATA) public controller: Controller,
    protected store : Store,
		protected router: Router,
    private readonly controllerService : ControllerService,
    private readonly dialogRef: MatDialogRef<EditDialogComponent>,
    private installationService : InstallationService
  ) {
    effect(() => {
			//se è stato caricata la lista dei controller associati all'installazione
      this.getAllInstallations()
		});
  }

  async ngOnInit(){}

  /**
   * Funzione per ricevere tutti i dati del controller
   */
  public async getAllInstallations(){
    const result = await this.installationService.getList(this.pageModel);
    this.installations = result.list;

    console.log(this.installations)
  }
  /**
   * Funzione che cancella il cambiato che stiamo facendo
   */
  public async clearEdited(){
    alert("Are you sure to delete?")
    this.store.dispatch(new DeleteController(this.fromFormToController())).subscribe({
      next:(res) => {
        this.dialogRef.close()
      }
    })
  }

  /**
   * Funzione che salva il controller modificato e lo manda al server
   */
  public async saveEdited() {
    const updateCtrl = this.fromFormToController()

    this.store.dispatch(new UpdateController(updateCtrl)).subscribe({
      next:(res : any) => {
        console.log("updated")
        if(res){
          this.dialogRef.close(updateCtrl)
        }
      },
      error:(err) => {
        alert("Errore nell'update del device")
        console.log("error : ", err)

      }

    })
  }

  /**
   * Funzione per modificare fatte vari campi
   */
  public fromFormToController(): Controller {

    const updatedController: Controller = this.controller

      updatedController.id = this.controller.id
      updatedController.name = this.editForm.get("name").value;
      updatedController.serialNumber = this.editForm.get("serialNumber").value ?? this.controller.serialNumber
      updatedController.description = this.editForm.get("description").value ?? this.controller.description
      updatedController.installationName = this.editForm.get("installationName").value ?? this.controller.installationName
      updatedController.installationId = this.findInstallationId(updatedController.installationName);
      updatedController.note = this.editForm.get("note").value ?? this.controller.note

      return updatedController;
  }

  public findInstallationId(installationName: string): number{
    for (const i of this.installations){
      if(i.name == installationName) return i.id;
    }

    return this.controller.installationId
  }

  public async attivaLicenza() {
    if(confirm(`Are you sure to activate a ${this.durataLicenza}-year-licence for ${this.controller.code}?\nIf confirmed, the activation is irreversible`)) {
      let startDate = formatDate(new Date(), 'yyyy-MM-dd', 'en');  //*data di oggi (giorno in cui attivo la licenza)
      let stopDate  = formatDate(new Date(moment(startDate).add(this.durataLicenza, 'years').subtract(1, 'days')["_d"]), 'yyyy-MM-dd', 'en');  //*data di fine licenza (aggiungo n anni e tolgo 1 giorno)
      const licenseName = `AUTO-${this.controller.code}`;
      const licenseCode = `${formatDate(startDate, 'yyMMdd', 'en')}EUR0${this.durataLicenza}-${this.controller.id}`;

      startDate = `${startDate}T00:00:00`;
      stopDate  = `${stopDate}T23:59:59`;

      console.log("licence name : ",licenseName)
      console.log("licence code : ",licenseCode)
      console.log("start date : ",startDate)
      console.log("stop date :", stopDate)
      console.log("controller id : ", this.controller.id)
      this.controllerService.startAutoLicence(licenseName, licenseCode, startDate, stopDate, this.controller.id).subscribe(response => {
        this.toggle = true;
        this.activeLicense = "Licence enabled"
      });

      this.getAllInstallations()
    }
  }



  /**
   * Funzione per chiudere il dialog
   */
  public closeDialog(e: any){
    e.preventDefault()
    this.dialogRef.close()
  }
}
