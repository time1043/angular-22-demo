import { Component, model } from '@angular/core'
import { FormsModule } from '@angular/forms'

@Component({
  imports: [FormsModule],
  selector: 'app-circle-size-field',
  styleUrl: './circle-size-field.css',
  templateUrl: './circle-size-field.html',
})
export class CircleSizeField {
  readonly size = model.required<number>()
}
