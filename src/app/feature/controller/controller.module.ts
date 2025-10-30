import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgxsModule } from '@ngxs/store';

import { ControllerRoutingModule } from './controller-routing.module';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ControllerListComponent } from './controller-list/controller-list.component';
import { ControllerState } from './state/controller-state';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { EditDialogComponent } from './controller-list/edit-dialog/edit-dialog.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { VncDialogComponent } from './vnc-dialog/vnc-dialog.component';



@NgModule({
   declarations: [
      ControllerListComponent,
      VncDialogComponent,
      EditDialogComponent
   ],

   imports: [
      CommonModule,
      RouterModule,
      ControllerRoutingModule,
      TableModule,
      ButtonModule,
      ReactiveFormsModule,
      FormsModule,
      //all'interno dell'array c'era scritto "DevicesStateModel"
      //se va lasciato, il routing tende a non funzionare
      //dando errore che il DevicesStateModel non è decorato con il decoratore @State()
      NgxsModule.forFeature([ControllerState]),
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatProgressSpinnerModule,
      MatIconModule
   ],

   exports:[
      ControllerListComponent
   ]
})
export class ControllerCoreModule { }
