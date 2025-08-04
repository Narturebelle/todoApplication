import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MaleuserComponent } from './maleuser/maleuser.component';
import { FemaleuserComponent } from './femaleuser/femaleuser.component';


@Component({
  selector: 'app-user',
  imports: [FormsModule, CommonModule, MaleuserComponent, FemaleuserComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {

  listOfFruits:string[] = ['mango','apple'];
  @Input() name:string="" ;
  @Output() newGender = new EventEmitter<string>();
  maleUser:string ="maleUSer";
  femaleUser:string ="femaleUSer";
 

  addGender(newGenderEvent:string){
    console.log("I am in user component :", newGenderEvent)
    this.newGender.emit(newGenderEvent);
  }

  addNewFruitIntoList(newFruit:string){
  this.listOfFruits.push(newFruit);
  }


}
