import { Component, Output } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserComponent } from './user/user.component';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  gender:string[]=['Male','Female'];



  //This method will add the genders into the array: 
  addGender(value:string){
    console.log("I am in app component :", value)
    this.gender.push(value);
  }
}
