import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './login/login';
import { Register } from './register/register';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Home } from './home/home';
import { FeedbackForm } from './feedback-form/feedback-form';
import { Booking } from './booking/booking';
import { Payment } from './payment/payment';
import { Caradd } from './caradd/caradd';
import { Admin } from './admin/admin';
import { AllUsers } from './all-users/all-users';

@NgModule({
  declarations: [
    App,
    Login,
    Register,
    Home,
    FeedbackForm,
    Booking,
    Payment,
    Caradd,
    Admin,
    AllUsers
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
