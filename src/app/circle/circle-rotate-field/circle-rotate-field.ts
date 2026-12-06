import { Component, model } from '@angular/core'
import { FormsModule } from '@angular/forms'

@Component({
  imports: [FormsModule],
  selector: 'app-circle-rotate-field',
  styleUrl: './circle-rotate-field.css',
  templateUrl: './circle-rotate-field.html',
})
export class CircleRotateField {
  readonly rotate = model.required<number>()
}
