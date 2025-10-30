import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withFetch, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { authInterceptor } from './utils/auth.interceptor';
import { CoreModule } from './core/core.module';
import { NgxsModule } from '@ngxs/store';
import { NgxsReduxDevtoolsPluginModule } from '@ngxs/devtools-plugin';
import { NgxsStoragePluginModule, StorageOption } from '@ngxs/storage-plugin';


@NgModule({
   declarations: [
      AppComponent,

   ],

   bootstrap: [
      AppComponent
   ],

   imports: [
      BrowserModule,
      AppRoutingModule,
      NgxsModule.forRoot(),
      NgxsReduxDevtoolsPluginModule.forRoot(),
      NgxsStoragePluginModule.forRoot({ keys: '*', storage: StorageOption.SessionStorage }),
      CoreModule
   ],

   exports: [
   ],

   providers: [
      provideAnimationsAsync(),
      provideHttpClient(withInterceptors([authInterceptor])),
      provideHttpClient(withFetch()),
      provideHttpClient(withInterceptorsFromDi()),
   ]
})
export class AppModule { }
