import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { log } from 'console';

@Component({
  selector: 'app-maleuser',
  imports: [CommonModule],
  templateUrl: './maleuser.component.html',
  styleUrl: './maleuser.component.css'
})
export class MaleuserComponent {

  @Input() usertype:String="";
 

 @Output() newFruit = new EventEmitter<string>();


// THis method will send the new fruit to parent 
addFruits(newFruit:string){
    this.newFruit.emit(newFruit);
  }

  


}
