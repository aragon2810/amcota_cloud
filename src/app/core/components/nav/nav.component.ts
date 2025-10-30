import { Component, effect } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../../feature/login/model/user';
import { LoadUsers } from '../../../feature/users/state/users-actions';
import { Subject } from 'rxjs';
import { AppUserService } from '../../../feature/users/services/app-user.service';
import { select, Store } from '@ngxs/store';
import { UsersState } from '../../../feature/users/state/users-state';
import { PageModel } from '../../../shared/model/page.model';
import { AppUser } from '../../../feature/users/model/app-user.model';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
})
export class NavComponent {
  username!: string | null;
  token!: string | null;
  userData : User

  loggedAdmin;
  loggedUser;
  loggedService;
  loggedDistr;

  //*variabili locali
  users: AppUser[] = [];
  allUsers: AppUser[] = [];
  activeUsers: any[] = [];
  pageModel: PageModel = new PageModel();

  //*signal selezione lista installazioni
  usersList = select(UsersState.getUsersList);

  //*per distruggere il componente
  destroy$: Subject<void> = new Subject<void>();

  constructor(
    protected store: Store,
    protected router: Router,
    private readonly userService: AppUserService
  ) {
    effect(
      () => {
        if (this.usersList()) {
          this.users = this.usersList().list;
          this.allUsers = [...this.users]; // salva la lista originale
        }
      },
      {
        allowSignalWrites: true,
      }
    );
  }

  ngOnInit() {
    if (typeof localStorage !== 'undefined') {
      this.username = localStorage.getItem('username');
      this.token = localStorage.getItem('token');
    }
    this.getAllUsers();
  }

  /**
   * Funzione che esegue la richiesta del caricamento degli utenti
   */
  protected async loadUsersList(): Promise<void> {
    this.pageModel.pageItems = 10000;
    this.store.dispatch(new LoadUsers(this.pageModel));
  }

  /**
   * Funzione che popola la tabella e aggiusta il formato della data
   */
  public async getAllUsers() {
    this.activeUsers = [];

    const result = await this.userService.getList(this.pageModel);
    this.users = result.list;

    this.users.forEach((user: AppUser) => {
      switch(user.profileName){
        case 'MASTER' :
          this.loggedAdmin = user.profileName
          break;
        case 'DISTR':
          this.loggedDistr = user.profileName
          break;
        case 'SERVICE':
          this.loggedService = user.profileName
          break;
        case 'USER':
          this.loggedUser = user.profileName
      }
    });
  }

  /*****************************
   * LOGOUT USER
   ****************************/
  public logoutUser() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('profileName');
    this.router.navigate(['']);
  }

}
