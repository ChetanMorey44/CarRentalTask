import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-caradd',
  standalone: false,
  templateUrl: './caradd.html',
  styleUrl: './caradd.css'
})
export class Caradd {
carForm = new FormGroup({
  model: new FormControl(''),
  brand: new FormControl(''),
  registrationNumber: new FormControl(''),
  rentPrice: new FormControl(),
  status: new FormControl(''),
 });

constructor(private httpClient: HttpClient){}

 public  handleSubmit(){
  console.log(this.carForm.value);

  this.httpClient.post('http://localhost:8082/saveCar', this.carForm.value).subscribe((carForm:any)=>{
    alert("CarInfo Successfully Done");

  }, error =>{
     console.error(error);
  })
 }
}
