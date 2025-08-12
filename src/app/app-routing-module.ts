import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { Home } from './home/home';
import { FeedbackForm } from './feedback-form/feedback-form';
import { Booking } from './booking/booking';
import { Payment } from './payment/payment';
import { Caradd } from './caradd/caradd';
import { Admin } from './admin/admin';
import { AllUsers } from './all-users/all-users';


const routes: Routes = [
  {
    path: 'login', component: Login
  },
  {
    path: 'register', component: Register
  },
   {
    path: '', component: Home
  },
   {
    path: 'feedbackForm', component: FeedbackForm
  },
  {
    path: 'bookingForm', component: Booking
  },
  {
    path: 'paymentForm', component: Payment
  },
  {
    path: 'carForm', component: Caradd
  },
  {
    path: 'admin', component: Admin
  },
  {
    path: 'onee', component: AllUsers
  }

];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
