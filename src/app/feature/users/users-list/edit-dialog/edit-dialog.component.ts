import { Component, effect, Inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AppUser } from '../../model/app-user.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngxs/store';
import { Router } from '@angular/router';
import { PageModel } from '../../../../shared/model/page.model';
import { DeleteUser, UpdateUser } from '../../state/users-actions';

@Component({
  selector: 'app-edit-dialog',
  templateUrl: './edit-dialog.component.html',
  styleUrl: './edit-dialog.component.css',
})
export class EditDialogComponent {
  userEdit = new FormGroup({
    username: new FormControl({
      value: this.userData.originUser.username,
      disabled: true,
    }),
    name: new FormControl(this.userData.originUser.name),
    service: new FormControl(this.userData.originUser.profileId),
    password: new FormControl(this.userData.originUser.clearPassword),
    confirmPassword: new FormControl(''),
    email: new FormControl(this.userData.originUser.email),
    emailAlarm1: new FormControl(this.userData.originUser.serviceEmail1),
    emailAlarm2: new FormControl(this.userData.originUser.serviceEmail2),
    enabled: new FormControl(this.userData.originUser.enabled),
    note: new FormControl(''),
  });

  //*variabili locali
  hidePassword = true;
  hideConfirmPassword = true;

  uniqueAuthLists: string[][] = [];

  user!: AppUser;
  pageModel: PageModel = new PageModel();
  profileName : any

  profiles = {
    USER: 5,
    DISTR: 3,
    SERVICE: 4
  };

  constructor(
    @Inject(MAT_DIALOG_DATA) public userData: any,
    protected store: Store,
    protected router: Router,
    private dialogRef: MatDialogRef<EditDialogComponent>
  ) {
    effect(() => {
      //se è stato caricata la lista dei controller associati all'installazione
    });

    this.user = userData.originUser;
  }

  ngOnInit() {
    this.profileName = localStorage.getItem('profileName')
    alert('Campi password non devono essere vuoti')
    // console.log("origin user : ", this.userData.originUser)
  }

  /**
   * Funzione per mostrare o nascondere la password
   */
  public togglePasswordVisibility(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.hidePassword = !this.hidePassword;
  }

  /**
   * Funzione per mostrare o nascondere la password di conferma
   */
  public toggleConfirmPasswordVisibility(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.hideConfirmPassword = !this.hideConfirmPassword;
  }

  /**
   * Funzione che cancella il cambiato che stiamo facendo
   */
  public async clearEdited() {
    const updateUser = this.fromFormToUser();

    if(this.profileName == "DISTR"){
      updateUser.id =  this.user.id
    }

    const confirmed = confirm("Are you sure to delete?");
    if (confirmed) {
      this.store.dispatch(new DeleteUser(updateUser)).subscribe({
        next: (res) => {
          this.dialogRef.close(updateUser);
        },
        error: (err) => {
          console.error("errore :", err);
        }
      });
    }
    else {
      this.dialogRef.close(updateUser);
    }
  }


  /**
   * Funzione per salvare i campi modificati
   */
  public saveEditedUser() {
    const updateUser = this.fromFormToUser();

    if(updateUser.clearPassword == updateUser.clearPasswordCheck){
      this.store.dispatch(new UpdateUser(updateUser)).subscribe({
        next: (res:any) => {
          if(res){
            alert('utente salvato con successo.')
            this.dialogRef.close(updateUser);
          }

        },
        error: (err) => {
          alert("Errore nell'update dell'utente");
          console.log('error : ', err);
        },
      });
    }
    else{
      this.dialogRef.close()
    }
  }


  public fromFormToUser(): AppUser {
    if(this.profileName == "MASTER"){
      const userUpdated: any = {
        id: this.user.id,
        profileId: this.user.profileId,
        username: this.userEdit.get('username').value ?? this.user.username,
        name: this.userEdit.get('name').value ?? this.user.name,
        clearPassword: this.userEdit.get('password').value!,
        email: this.userEdit.get('email').value ?? this.user.email,
        serviceEmail1: this.userEdit.get('emailAlarm1').value ?? this.user.serviceEmail1,
        serviceEmail2: this.userEdit.get('emailAlarm2').value ?? this.user.serviceEmail2,
        enabled: this.userEdit.get('enabled').value ?? this.user.enabled,
        note: this.userEdit.get('note').value,
        clearPasswordCheck: this.userEdit.get('confirmPassword').value ?? this.user.clearPasswordCheck,
        profileName: undefined
      };
      // return userUpdated;
      userUpdated.profileId = this.userEdit.get("service").value

      this.userData.updatedUser = userUpdated;
      return this.userData.updatedUser;
    }else if(this.profileName == "DISTR"){
      const userUpdated: any = {
        name: this.userEdit.get('name').value,
        email: this.userEdit.get('email').value,
        clearPassword: this.userEdit.get('password').value,
        clearPasswordCheck: this.userEdit.get('confirmPassword').value,
        serviceEmail1: this.userEdit.get('emailAlarm1').value ?? this.userData.serviceEmail1,
        serviceEmail2: this.userEdit.get('emailAlarm2').value ?? this.userData.serviceEmail2,
      };

      return userUpdated;
    }
    return null
  }


/**
 *Funzione per la selezione del profilo utente
 */
  public closeDialog() {
    this.dialogRef.close(EditDialogComponent);
  }
}
