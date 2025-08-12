import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: false,
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking {
bookingForm = new FormGroup({
  fullName: new FormControl(''),
  email: new FormControl(''),
  phone: new FormControl(''),
  pickupLocation: new FormControl(''),
  pickupDate: new FormControl(''),
  dropoffDate: new FormControl(''),
  paymentMethod: new FormControl(''),
 });

constructor(private httpClient: HttpClient){}

 public  handleSubmit(){
  console.log(this.bookingForm.value);

  this.httpClient.post('http://localhost:8082/saveBooking', this.bookingForm.value).subscribe((bookingForm:any)=>{
    alert("User Booking Successfully Done");
    
  }, error =>{
     console.error(error);
  })
 }
}
