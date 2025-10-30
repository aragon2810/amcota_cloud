import { Component, effect, Inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngxs/store';
import { Installation } from '../../model/installation.model';
import { Router } from '@angular/router';
import { InstallationService } from '../../services/installation.service';
import { AppUser } from '../../../users/model/app-user.model';
import { PageModel } from '../../../../shared/model/page.model';
import { AppUserService } from '../../../users/services/app-user.service';
import {
  DeleteInstallation,
  UpdateInstallation,
} from '../../state/installation-actions';

@Component({
  selector: 'app-edit-dialog',
  templateUrl: './edit-dialog.component.html',
  styleUrl: './edit-dialog.component.css',
})
export class EditDialogComponent {
  editInstallation = new FormGroup({
    name: new FormControl(this.installation.name),
    distributor: new FormControl(this.installation.distributorUserName || null),
    service: new FormControl(this.installation.serviceUserName || null),
    user: new FormControl(this.installation.finalUserName ?? null),
    note: new FormControl(''),
  });

  installations: Installation[] = [];
  users: AppUser[] = [];
  pageModel: PageModel = new PageModel();

  authLists: any[] = [];
  uniqueAuthLists: string[][] = [];

  distributorProfile: AppUser[] = [];
  serviceProfile: AppUser[] = [];
  userProfile: AppUser[] = [];

  constructor(
    @Inject(MAT_DIALOG_DATA) public installation: Installation,
    protected store: Store,
    protected router: Router,
    private readonly installationService: InstallationService,
    private readonly usersService: AppUserService,
    private readonly dialogRef: MatDialogRef<EditDialogComponent>
  ) {
    effect(() => {
      //*se è stato caricata la lista dei controller associati all'installazione
      this.getEditInstallation();
      this.getControllers();
    });
  }

  ngOnInit() {
    this.getAllUsers();
  }

  /**
   * !Funzione per ricevere tutte le installations
   */
  public async getEditInstallation() {
    const result = await this.installationService.getList(this.pageModel);
    this.installations = result.list;
  }

  /**
   * !Funzione per ricevere tutte le installations e togliendo duplicati
   */
  public async getControllers() {
    const result = await this.usersService.getList(this.pageModel);
    this.users = result.list;

    const uniqueAuthLists: string[][] = [];

    this.users.forEach((user: any) => {
      if (user.authList) {
        const isDuplicate = uniqueAuthLists.some(
          (authArray: string[]) =>
            JSON.stringify(authArray) === JSON.stringify(user.authList)
        );

        if (!isDuplicate) {
          uniqueAuthLists.push(user.authList);
        }
      }
    });
    this.uniqueAuthLists = uniqueAuthLists;
  }

  /**
   * !Funzione che mostra tutti gli utenti
   */
  public async getAllUsers() {
    const result = await this.usersService.getList(this.pageModel);
    this.users = result.list;

    result.list.forEach((user: AppUser) => {
      if (user.profileId == 5) {
        this.userProfile.push(user);
      } else if (user.profileId == 3) {
        this.distributorProfile.push(user);
      } else if (user.profileId == 4) {
        this.serviceProfile.push(user);
      }
    });
  }

  /**
   * !Funzione per salvare i campi modificati nel installation-list --> edit-dialog
   */
  public async updateInstallation() {
    const updateInstall = this.fromFormToController();

    this.store.dispatch(new UpdateInstallation(updateInstall)).subscribe({
      next: (res) => {
        // console.log("updated installation : ", updateInstall)
        this.dialogRef.close(updateInstall);
      },
      error: (err) => {
        console.error('errore nel salvataggio : ', JSON.stringify(err));
      },
    });
  }

  /**
   * !Funzione per eliminare un installazione già presente
   */
  public async deleteInstallation() {
    const updateCtrl = this.fromFormToController();

    const confirmed = confirm('Are you sure to delete?');
    if (confirmed) {
      this.store.dispatch(new DeleteInstallation(updateCtrl)).subscribe({
        next: (res) => {
          if (updateCtrl.finalUserName.length > 0) {
            alert(
              `Attenzione! Installazione associata ad un utente : ${updateCtrl.finalUserName}`
            );
          }
          this.dialogRef.close(updateCtrl);
        },
        error: (err) => {
          console.error('errore :', err);
        },
      });
    } else {
      this.dialogRef.close(true);
    }
  }

  /**
   * !!Funzione per modificare i vari campi
   */
  public fromFormToController(): Installation {
    const updatedInstallation: Installation = this.installation;

    const selectedDistributor = this.editInstallation.get('distributor')!.value;
    const selectedService = this.editInstallation.get('service')!.value;
    const selectedUser = this.editInstallation.get('user')!.value;

    //*campi da mandare al db dopo aver modificato un'installazione
    updatedInstallation.name =
      this.editInstallation.get('name').value ?? this.installation.name;

    //*gestione del campo distributo
    if (selectedDistributor) {
      updatedInstallation.distributorUserId = this.getDistributorId();
    }

    //*gestione del campo service
    if (selectedService) {
      updatedInstallation.serviceUserId = this.getServiceId();
    }

    //*gestione del campo user
    if (selectedUser) {
      updatedInstallation.finalUserId = [];

      this.getFinalUserId().forEach((uid) => {
        updatedInstallation.finalUserId.push(uid);
      });
    }

    //*se i campi passati come argomento non esistono settali a null
    if (!selectedDistributor) {
      updatedInstallation.distributorUserId = null;
    }
    if (!selectedService) {
      updatedInstallation.serviceUserId = null;
    }

    return updatedInstallation;
  }

  //!funzione per assegnare un installation ad un distributor
  public getDistributorId(): number {
    for (const distr of this.distributorProfile) {
      if (distr.distribParentName) {
        return distr.id;
      }
    }
    return null;
  }

  //!funzione per assegnare un installation ad un service
  public getServiceId(): number {
    for (const service of this.serviceProfile) {
      if (service.serviceParentName) {
        return service.id;
      }
    }
    return null;
  }

  //!funzione per assegnare un installation ad un uuser
  public getFinalUserId(): number[] {
    let userId: number[] = [];
    let userSelected = this.editInstallation.get('user').value;

    this.userProfile.forEach((u) => {
      userSelected.forEach(us => {
        if(us == u.name){
          userId.push(Number(u.id));
        }
      })
    })
    return userId;
  }

  /**
   * !Funzione che elimina un installazione specifica
   */

  //!Funzione per la chiusura del dialog sul click del cta
  public closeDialog(e: any) {
    e.preventDefault();
    this.dialogRef.close();
  }
}
