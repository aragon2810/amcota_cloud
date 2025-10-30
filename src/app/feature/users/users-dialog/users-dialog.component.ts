import { InsertUser } from './../state/users-actions';
import { Component, Inject, inject} from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngxs/store';
import { AppUserService } from '../services/app-user.service';

@Component({
  selector: 'app-users-dialog',
  templateUrl: './users-dialog.component.html',
  styleUrl: './users-dialog.component.css',
})
export class UsersDialogComponent {
  readonly dialog = inject(MatDialog);

  userForm = new FormGroup({
    username: new FormControl(''),
    name: new FormControl('', [Validators.required, Validators.minLength(3), UsernameValidator.checkWhiteSpace]),
    service: new FormControl(''),
    password: new FormControl('', [PasswordValidator.checkCharacters]),
    confirmPassword: new FormControl(''),
    email: new FormControl(''),
    emailAlarm1: new FormControl(''),
    emailAlarm2: new FormControl(''),
    enabled: new FormControl(''),
    note: new FormControl(''),
  });

  //*variabili locali
  hidePassword = true;
  hideConfirmPassword = true;


  constructor(
    private store : Store,
    private dialogRef: MatDialogRef<UsersDialogComponent>,
    private userService : AppUserService
  ){}

  ngOnInit(){
    alert("La password deve contenere una lettera maiuscola, un numero ed un carattere speciale")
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
   * Funzione per salvare l'utente appena creato
   */
  public async saveUser() {
    const addUser = this.fromFormToUser()

    if ( this.userForm.get('password')?.value == this.userForm.get('confirmPassword')?.value){
      this.store.dispatch(new InsertUser(addUser)).subscribe({
        next:(res) => {
          this.dialogRef.close()
        },
        error:(err) => {
          console.error("errore nel salvataggio di un nuovo utente")
        }
      })
    }
    else {
      this.dialogRef.close()
    }
  }


  public fromFormToUser(){
    const addNewUser : any = {
      username: this.userForm.get("username")!.value,
      name: this.userForm.get("name")!.value,
      profileId: this.setUserProfileId(),
      clearPassword: this.userForm.get("password")!.value,
      clearPasswordCheck: this.userForm.get("confirmPassword")!.value,
      email: this.userForm.get("email")!.value,
      serviceEmail1: this.userForm.get("emailAlarm1")!.value,
      serviceEmail2: this.userForm.get("emailAlarm2")!.value,
      enabled: this.userForm.get("enabled")!.value ,
      note: this.userForm.get("note")!.value
    }

    return addNewUser
  }

  public setUserProfileId(){
    let profileId : any;

    if(this.userForm.get("service")!.value == "DISTR"){
      profileId = 3
    }
    else if(this.userForm.get("service")!.value == "USER"){
      profileId = 5
    }
    else if(this.userForm.get("service")!.value == "SERVICE"){
      profileId = 4
    }
    return profileId
  }

  /**
   * Funzione per cancellare l'utente che si sta creando
   * senza averlo salvato
   */
  public async clearUser() {
    this.dialogRef.close();
  }

  /**
   * Funzione per chiudere il dialog
   */
  public closeDialog() {
    this.dialogRef.close();
  }
}


export class UsernameValidator {
  static checkWhiteSpace(control: AbstractControl): ValidationErrors | null {
    let controlName : any;
    control.value == null ? controlName = '' : controlName = control.value;

    if(controlName.indexOf(' ') >= 0){
      return {noSpaceAllowed : true}
    }

    return null;
  }
}

export class PasswordValidator {
  static checkCharacters(control: AbstractControl): ValidationErrors | null {
    const password = control.value as string;

    // Regular expressions to check for different conditions
    const hasUpperCase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?_":{}|<>]/.test(password);

    const errors: ValidationErrors = {};

    if (!hasUpperCase) {
      errors['uppercase'] = 'Password should contain at least one uppercase letter.';
    }

    if (!hasNumber) {
      errors['number'] = 'Password should contain at least one number.';
    }

    if (!hasSpecialChar) {
      errors['specialChar'] = 'Password should contain at least one special character.';
    }

    // If the errors object is empty, the password is valid
    return Object.keys(errors).length ? errors : null;
  }
}
