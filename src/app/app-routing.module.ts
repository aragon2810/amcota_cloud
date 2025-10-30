import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavComponent } from './core/components/nav/nav.component';
import { LoginLayoutComponent } from './feature/login/login-layout/login-layout.component';
import { AuthGuard } from './utils/auth.guard';

const routes: Routes = [
	{path: '', component : LoginLayoutComponent},
	{path: '', component: NavComponent, canActivate: [AuthGuard],
		children:[
			{
				path: 'installations',
				loadChildren: () =>
					import('./feature/installation/installation.module')
				.then((m) => m.InstallationCoreModule),
			},
			{
				path: 'about',
				loadChildren: () =>
					import('./feature/about/about.module')
				.then((m) => m.AboutCoreModule),
			},
      {
				path: 'devices',
				loadChildren: () =>
					import('./feature/controller/controller.module')
				.then((m) => m.ControllerCoreModule),
			},
      {
				path: 'users',
				loadChildren: () =>
					import('./feature/users/users.module')
				.then((m) => m.UsersCoreModule),
			},
      {
				path: 'license',
				loadChildren: () =>
					import('./feature/license/license.module')
				.then((m) => m.LicenseCoreModule),
			},
      {
				path: 'help',
				loadChildren: () =>
					import('./feature/help/help.module')
				.then((m) => m.HelpCoreModule),
			}
		],
	},
];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
	exports: [RouterModule],
})
export class AppRoutingModule {}
