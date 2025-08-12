import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-payment',
  standalone: false,
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class Payment {
paymentForm = new FormGroup({
  bookingId: new FormControl(),
  amount: new FormControl(),
  paymentDate: new FormControl(''),
  status: new FormControl(''),
 });

constructor(private httpClient: HttpClient){}

 public  handleSubmit(){
  console.log(this.paymentForm.value);

  this.httpClient.post('http://localhost:8082/savePayment', this.paymentForm.value).subscribe((savePayment:any)=>{
    alert("User Payment Successfully Done");
    
  }, error =>{
     console.error(error);
  })
 }
}
