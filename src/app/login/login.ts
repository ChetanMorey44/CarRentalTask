// import { HttpClient } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  data = new FormGroup({
  userId: new FormControl(''),
  password: new FormControl('')
 });


constructor(private httpClient: HttpClient){}

 public  handleSubmit(){
  console.log(this.data.value);

  this.httpClient.post('http://localhost:8082/loginUser', this.data.value).subscribe((data:any)=>{
    console.log(data);
    if(data==true){
      alert("Login Successfully Done")
    }
    else{
      alert("Wrong Cridentials Please try again");
    }
  })
 }
}
