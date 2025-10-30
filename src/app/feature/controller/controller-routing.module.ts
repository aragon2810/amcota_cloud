import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ControllerListComponent } from './controller-list/controller-list.component';


const routes: Routes = [
   { path : ''           , component : ControllerListComponent },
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
export class ControllerRoutingModule { }
