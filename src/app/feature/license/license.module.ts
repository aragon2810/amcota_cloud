import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { NgxsModule } from '@ngxs/store';
import { LicenseRoutingModule} from './license-routing.module';

import { LicenseListComponent } from './license-list/license-list.component';
import { LicenseDialogComponent } from './license-dialog/license-dialog.component';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { LicenceState } from './state/licence-state';



@NgModule({
   declarations: [
    LicenseListComponent,
    LicenseDialogComponent
   ],

   imports: [
      CommonModule,
      RouterModule,
      LicenseRoutingModule,
      //all'interno dell'array c'era scritto "DevicesStateModel"
      //se va lasciato, il routing tende a non funzionare
      //dando errore che il DevicesStateModel non è decorato con il decoratore @State()
      NgxsModule.forFeature([LicenceState]),
      TableModule,
      ButtonModule
   ],

   exports:[
      LicenseListComponent
   ]
})
export class LicenseCoreModule { }
