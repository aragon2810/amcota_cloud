import { LicenseListComponent } from './license-list/license-list.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


const routes: Routes = [
   { path : ''           , component : LicenseListComponent },
   //{ path : 'controller' , component : ControllerListComponent       }
];

@NgModule({
   imports: [
      RouterModule.forChild(routes)
   ],

   exports: [
      RouterModule
   ]
})
export class LicenseRoutingModule { }
