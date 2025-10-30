import { HttpClient, HttpResponse } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { AuthenticationRequest } from '../classes/authentication-request';
import { User } from '../model/user';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  public userAuthList = new EventEmitter<any>();
  constructor( private http : HttpClient) { }

    /*****************************
   * AUTHENTICATING USER
   ****************************/
	public SignIn(username: string, password: string): Observable<User> {
		const body: AuthenticationRequest = {
			username: username,
			password: password,
		};
		return this.http.post<User>(`${environment.baseUrl}/auth/login`, body, {
				observe: 'response',
			})
			.pipe(
				map((resp: HttpResponse<User>) => {
				const user = resp.body;
				user.token = resp.headers.get('Authorization')!;

				localStorage.setItem("username", user.username!);
				localStorage.setItem("token", user.token);
        localStorage.setItem("profileName",user.profileName)

				return user;
				})
			);
	}

	//TODO: SISTEMARE QUI
	public get isAuthenticated(): boolean{
		return true;
	}
}
