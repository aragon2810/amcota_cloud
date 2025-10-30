import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

import { NgxsModule } from '@ngxs/store';
import { UsersRoutingModule } from './users-routing.module';
import { UsersListComponent } from './users-list/users-list.component';
import { UsersDialogComponent } from './users-dialog/users-dialog.component';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { UsersState } from './state/users-state';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {MatButtonModule} from '@angular/material/button';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatIconModule} from '@angular/material/icon';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { EditDialogComponent } from './users-list/edit-dialog/edit-dialog.component';



@NgModule({
   declarations: [
      UsersListComponent,
      UsersDialogComponent,
      EditDialogComponent
   ],

   imports: [
      CommonModule,
      RouterModule,
      UsersRoutingModule,
      //all'interno dell'array c'era scritto "DevicesStateModel"
      //se va lasciato, il routing tende a non funzionare
      //dando errore che il DevicesStateModel non è decorato con il decoratore @State()
      NgxsModule.forFeature([UsersState]),
      TableModule,
      ButtonModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatButtonModule,
      MatCheckboxModule,
      MatIconModule,
      MatSlideToggleModule,
      ReactiveFormsModule
   ],

   exports:[
      UsersListComponent
   ]
})
export class UsersCoreModule { }
