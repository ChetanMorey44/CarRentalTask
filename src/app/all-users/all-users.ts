import { Component } from '@angular/core';
import { Registerdada } from '../service/registerdada';

@Component({
  selector: 'app-all-users',
  standalone: false,
  templateUrl: './all-users.html',
  styleUrl: './all-users.css'
})
export class AllUsers {
  users: any[]=[];
  constructor(private registerDada: Registerdada ){
  }
  ngOnInit(){
    this.getAllUser();
  }
  
  getAllUser(){
    this.registerDada.getAllUser().subscribe((res)=>{
      console.log(res);
      this.users=res;
    })
  }
}
