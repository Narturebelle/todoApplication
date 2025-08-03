import { Component, Input, Output } from '@angular/core';
import { log } from 'console';

@Component({
  selector: 'app-maleuser',
  imports: [],
  templateUrl: './maleuser.component.html',
  styleUrl: './maleuser.component.css'
})
export class MaleuserComponent {

  @Input() usertype:String="";
  @Output() name:String="vijay";


  getTheUserName(value:String){
    this.name = value;
    console.log("Name is: ",this.name);
  }


}
