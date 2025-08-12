import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
searchForm = new FormGroup({
    pickupLocation: new FormControl(''),
    pickupDate: new FormControl(''),
    dropoffDate: new FormControl('')
  });

  cars = [
    {
      model: 'Swift Dzire',
      brand: 'Maruti',
      registrationNumber: 'MH12AB1234',
      rentPrice: 1200,
      image: 'assets/images/swift.jpg'
    },
    {
      model: 'Creta',
      brand: 'Hyundai',
      registrationNumber: 'MH14CD5678',
      rentPrice: 2500,
      image: 'assets/images/creta.jpg'
    }
  ];

  searchCars() {
    console.log(this.searchForm.value);
    // Here you will call API to fetch filtered cars from Spring Boot
  }

  bookCar(car: any) {
    alert(`Booking car: ${car.model} (${car.brand})`);
    // Navigate to booking form or send booking API request
  }
}
