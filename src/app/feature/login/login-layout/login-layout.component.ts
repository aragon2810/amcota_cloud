import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';
import { User } from '../model/user';


@Component({
   selector: 'app-login-layout',
   templateUrl: './login-layout.component.html',
   styleUrl: './login-layout.component.css'
})
export class LoginLayoutComponent {
   constructor(
      private router      : Router,
      private authService : AuthenticationService
   ) {}

   //*form group
   LoginUserForm = new FormGroup({
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required]),
   });

    @Output() userAuthList = new EventEmitter<any>()
    userAuthenticated : User

   /**
    * Funzione che esegue il login.
    */
   public loginUser() {
      const username = this.LoginUserForm.value.username!;
      const password = this.LoginUserForm.value.password!;

      if (!username || !password) {
        alert("Username and password are required");
        return;
      }


      this.authService.SignIn(username, password).subscribe({
         next:(res : any) => {
            const token = localStorage.getItem('token');
            const user = localStorage.getItem('username');

            this.userAuthenticated = res

            if(token && user){
               this.router.navigateByUrl('/devices',{state : {userData : this.userAuthenticated}});
            }
            else{
               alert("Errore token non esiste")
            }
         },
         error:(err) => {
            console.error('Errore di autenticazione : ', err)
            alert('Username o password non valido')
         }
      });
   }

}
