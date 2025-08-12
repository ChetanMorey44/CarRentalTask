import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-feedback-form',
  standalone: false,
  templateUrl: './feedback-form.html',
  styleUrl: './feedback-form.css'
})
export class FeedbackForm {
feedbackForm = new FormGroup({
  fullName: new FormControl(''),
  email: new FormControl(''),
  rating: new FormControl(''),
  comments: new FormControl('')
 });

constructor(private httpClient: HttpClient){}

 public  handleSubmit(){
  console.log(this.feedbackForm.value);

  this.httpClient.post('http://localhost:8082/saveFeedback', this.feedbackForm.value).subscribe((feedbackForm:any)=>{
    alert("User Submited FeedBack");
    
  }, error =>{
     console.error(error);
  })
 }
}
