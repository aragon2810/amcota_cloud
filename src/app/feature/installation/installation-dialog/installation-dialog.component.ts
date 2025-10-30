
import { Component, effect, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { select, Store } from '@ngxs/store';
import { AppUserService } from '../../users/services/app-user.service';
import { AppUser } from '../../users/model/app-user.model';
import { PageModel } from '../../../shared/model/page.model';
import { UsersState } from '../../users/state/users-state';
import { Subject } from 'rxjs';
import { LoadUsers } from '../../users/state/users-actions';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { DeleteInstallation, InsertInstallation } from '../state/installation-actions';
import { Installation } from '../model/installation.model';


@Component({
  selector: 'app-installation-dialog',
  templateUrl: './installation-dialog.component.html',
  styleUrl: './installation-dialog.component.css',
})
export class InstallationDialogComponent {
  readonly dialog = inject(MatDialog);

  installationForm = new FormGroup({
    name : new FormControl('', [Validators.required,Validators.minLength(3)]),
    distributor: new FormControl(''),
    service : new FormControl(''),
    user : new FormControl(['']),
    note : new FormControl('')
  })



  //*variabili locali
  users: AppUser[] = [];
  pageModel: PageModel = new PageModel();


  distributorProfile : AppUser[] = []
  serviceProfile: AppUser[] = []
  userProfile: AppUser[] = []


  //*signal selezione lista installazioni
  usersList = select(UsersState.getUsersList);

  //*per distruggere il componente
  destroy$: Subject<void> = new Subject<void>();

  constructor(
    protected store: Store,
    protected router: Router,
    private readonly userService: AppUserService,
    private readonly dialogRef: MatDialogRef<InstallationDialogComponent>
  ) {
    effect(
      () => {

        this.getAllUsers();
      },
      {
        allowSignalWrites: true,
      }
    );
  }

  ngOnInit() {
    this.loadUsersList();
  }

  /**
   * Funzione che esegue la richiesta del caricamento degli utenti
   */
  protected async loadUsersList(): Promise<void> {
    this.pageModel.pageItems = 10000;
    this.store.dispatch(new LoadUsers(this.pageModel));
  }


  /**
   * Funzione che mostra tutti gli utenti
   */
  public async getAllUsers() {
    const result = await this.userService.getList(this.pageModel);
    this.users = result.list

    result.list.forEach((user : AppUser) => {
      if(user.profileId == 5){
        this.userProfile.push(user)
      }
      else if(user.profileId == 3){
        this.distributorProfile.push(user)
      }
      else if(user.profileId == 4){
        this.serviceProfile.push(user)
      }
    })
  }


  /**
   * Funzione per aggiungere una nuova installazione
  */
  public async insertInstallation() {
    const saved = this.fromFormToInstallation();

    this.store.dispatch(new InsertInstallation(saved)).subscribe({
      next: (res: any) => {
        if (res) {
          this.dialogRef.close(saved);
        }
      },
      error: (err) => {
        alert("Errore installazione, riprova");
        console.log("error: ", JSON.stringify(err));
      }
    });
  }



  public fromFormToInstallation() : Installation{
    const installedDevices : any = {
      name: this.installationForm.get('name').value,
      // distributorUserId : this.getDistrId(),
      // serviceUserId : this.getServiceId(),
      // finalUserId : this.getUserId()
    }

    if(this.installationForm.get('distributor').value){
      installedDevices.distributorUserId = this.getDistrId() || null
    }

    if(this.installationForm.get('service').value){
      installedDevices.serviceUserId = this.getServiceId() || null
    }

    if(this.installationForm.get('user').value){
      installedDevices.finalUserId = this.getUserId() || null
    }

    return installedDevices
  }

  //!funzione per assegnare un utente distributor ad un'installazione
  public getDistrId() : number | null {
    for(const dist of this.distributorProfile){
      if(dist.distribParentName){
        return dist.id
      }
    }
    return null;
  }

  //!funzione per assegnare un utente service ad un'installazione
  public getServiceId(): number | null {
    for(const service of this.serviceProfile){
      if(service.serviceParentName){
        return service.id
      }
    }
    return null;
  }

  //!funzione per assegnare un utente user ad un'installazione
  public getUserId(): number[]{
    let usrId : number [] = []
    let userSelected = this.installationForm.get('user').value;

    userSelected.forEach(us => {
      this.userProfile.forEach(u => {
        if(us == u.name){
          usrId.push(Number(u.id));
        }
      });
    });

    return usrId
  }


  /**
   * Funzione cancella la nuova installazione che si vuole aggiungere
  */
    public async clearInstallation(){
      alert("Are you sure to delete?")
      this.store.dispatch(new DeleteInstallation(this.fromFormToInstallation())).subscribe({
        next:(res) => {
          console.log("Installazione eliminato : ", res)
          this.dialogRef.close()
        },
        error:(err) => {
          console.error("Errore eliminazione : ", err)
        }
      })
    }

  /**
   * Funzione per chiudere il dialog
   */
  public closeDialog(event:any){
    event.preventDefault()
    this.dialogRef.close()
  }
}
