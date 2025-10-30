import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InstallationListComponent } from './installation-list/installation-list.component';
import { InstallationState } from './state/installation-state';
import { NgxsModule } from '@ngxs/store';
import { InstallationRoutingModule } from './installation-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {MatButtonModule} from '@angular/material/button';
import { InstallationDialogComponent } from './installation-dialog/installation-dialog.component';
import { UsersState } from '../users/state/users-state';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { EditDialogComponent } from './installation-list/edit-dialog/edit-dialog.component';






@NgModule({
   declarations: [
      InstallationListComponent,
      InstallationDialogComponent,
      EditDialogComponent
   ],


   imports: [
      CommonModule,
      RouterModule,
      InstallationRoutingModule,
      NgxsModule.forFeature([InstallationState]),
      NgxsModule.forFeature([UsersState]),
      TableModule,
      ButtonModule,
      MatInputModule,
      MatFormFieldModule,
      MatSelectModule,
      MatButtonModule,
      ReactiveFormsModule,
      MatCheckboxModule,
      FormsModule
   ],

   exports:[
      InstallationListComponent
   ],
})
export class InstallationCoreModule { }
