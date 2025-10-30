import { Component, effect, inject, ViewChild } from '@angular/core';
import { AppUserService } from '../services/app-user.service';
import { select, Store } from '@ngxs/store';
import { Router } from '@angular/router';
import { UsersState } from '../state/users-state';
import { AppUser } from '../model/app-user.model';
import { LoadUsers } from '../state/users-actions';
import { PageModel } from '../../../shared/model/page.model';
import { Subject } from 'rxjs/internal/Subject';
import { MatDialog } from '@angular/material/dialog';
import { UsersDialogComponent } from '../users-dialog/users-dialog.component';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';
import { Table } from 'primeng/table';


@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css'
})
export class UsersListComponent {
  @ViewChild('dt') dt: Table;

  readonly dialog = inject(MatDialog);

    //*variabili locali
    users         : AppUser[] = []
    allUsers      : AppUser[] = []
    activeUsers   : any[] = []
    pageModel     : PageModel = new PageModel();

    //*signal selezione lista installazioni
    usersList = select(UsersState.getUsersList);
    profileName : string

    //*per distruggere il componente
	  destroy$ : Subject<void>  = new Subject<void>();

  	constructor(
      protected store : Store,
      protected router: Router,
      private readonly userService : AppUserService
    ){
      effect(() => {
        if(this.usersList()){

          this.users = this.usersList().list;
          this.allUsers = [...this.users]; // salva la lista originale
        }

      },{
        allowSignalWrites : true
      });
    }


    ngOnInit(){
      this.getAllUsers()
      this.profileName = localStorage.getItem('profileName')

    }


    /**
	 * Funzione che esegue la richiesta del caricamento degli utenti
	 */
    protected async loadUsersList(): Promise<void>{
      this.pageModel.pageItems = 10000;
      this.store.dispatch(new LoadUsers(this.pageModel));
    }

    /**
	 * Funzione che popola la tabella e aggiusta il formato della data
	 */
    public async getAllUsers(){
      this.activeUsers = []

      const result = (await this.userService.getList(this.pageModel));
      this.users = result.list

      this.users.forEach((user : AppUser) => {
        if(user.authList == "MASTER"){
          this.users.shift()
        }
        return user.enabled === true ? this.activeUsers.push(user.enabled) : user.enabled
      })
    }

  /**
   *Funzione per filtrare e trovare un utente specifico
   */

   applyGlobalFilter(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.dt.filterGlobal(inputElement.value, 'contains');
  }

  /**
   * Funzione per aprire e salva un'utente nuovo
   */
  public openDialog(){
    const dialogRef = this.dialog.open(UsersDialogComponent, {disableClose:true})

    //dopo il salvataggio di un nuovo utente, ricarica la pagina
    dialogRef.afterClosed().subscribe((savedNewUserData: any) =>{
      if(!savedNewUserData){
        dialogRef.close()
      }
      else{
        console.log("saved new user : ", savedNewUserData)
      }
      //funzione che ricarica la lista di utenti
      this.getAllUsers()
    })
  }


  /**
   * Funzione per aggiornare un'utente specifico
   */
  public openEditDialog(user:AppUser){
    const dialogRef = this.dialog.open(EditDialogComponent,{data : {originUser : user, updatedUser : undefined}, disableClose:true})

    dialogRef.afterClosed().subscribe((userData: any) => {
      //ricarica della pagina
      userData.updatedUser = userData


      if(userData.profileId == 5){
        userData.updatedUser.authList = ["USER"]
      }
      else if(userData.profileId == 3){
        userData.updatedUser.authList = ["DISTR"]
        userData.updatedUser.enabled = userData.enabled
      }
      else{
        userData.updatedUser.authList = ["SERVICE"]
      }

      userData.updatedUser.profileName = userData.updatedUser.authList.toString()
      userData.updatedUser.creationDate = user.creationDate



      console.log(this.users)
      console.log(userData)

      if (userData.updatedUser) {
        //trova l'utente modificato tramite l'id
        const index = this.users.findIndex(usr => usr.id === userData.id);

        if (index !== -1) {
          // update dell'utente specifico
          this.users[index] = userData.updatedUser;
        }
        this.getAllUsers()
      }

    });
  }
}
