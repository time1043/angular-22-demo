import { Component, model } from '@angular/core'
import { FormsModule } from '@angular/forms'

@Component({
  imports: [FormsModule],
  selector: 'app-circle-text-field',
  styleUrl: './circle-text-field.css',
  templateUrl: './circle-text-field.html',
})
export class CircleTextField {
  readonly text = model.required<string>()
}
