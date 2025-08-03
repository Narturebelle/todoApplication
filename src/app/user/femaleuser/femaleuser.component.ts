import { Component, Input, Output } from '@angular/core';

@Component({
  selector: 'app-femaleuser',
  imports: [],
  templateUrl: './femaleuser.component.html',
  styleUrl: './femaleuser.component.css'
})
export class FemaleuserComponent {
  @Input() usertype:string="";
  @Output() name:string="vijaya";

}
