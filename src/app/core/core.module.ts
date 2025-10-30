import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavComponent } from './components/nav/nav.component';
import { LayoutModule } from '@angular/cdk/layout';
import { RouterModule } from '@angular/router';
import { LoginCoreModule } from '../feature/login/login.module';
import { InstallationCoreModule } from '../feature/installation/installation.module';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { AboutCoreModule } from '../feature/about/about.module';
import { ControllerCoreModule } from '../feature/controller/controller.module';



@NgModule({
   declarations: [NavComponent],

   imports: [
      CommonModule,
      RouterModule,
      LayoutModule,
      MatMenuModule,
      MatSidenavModule,
      LoginCoreModule,
      AboutCoreModule,
      InstallationCoreModule,
      ControllerCoreModule,
   ],

   exports:[
      NavComponent,
   ]
})
export class CoreModule { }
