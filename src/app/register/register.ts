import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

 




  register = new FormGroup({
  name: new FormControl(''),
  email: new FormControl(''),
  password: new FormControl('')
 });

constructor(private httpClient: HttpClient){}

 public  handleSubmit(){
  console.log(this.register.value);

  this.httpClient.post('http://localhost:8082/addUser', this.register.value).subscribe((data:any)=>{
    alert("User Registered Successfully");
    
  }, error =>{
     console.error(error);
  })
 }
}
