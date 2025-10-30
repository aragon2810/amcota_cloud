import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InstallationListComponent } from './installation-list/installation-list.component';


const routes: Routes = [
   { path : ''           , component : InstallationListComponent },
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
export class InstallationRoutingModule { }
