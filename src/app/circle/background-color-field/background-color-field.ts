import { Component, model } from '@angular/core'
import { FormsModule } from '@angular/forms'

@Component({
  imports: [FormsModule],
  selector: 'app-background-color-field',
  styleUrl: './background-color-field.css',
  templateUrl: './background-color-field.html',
})
export class BackgroundColorField {
  readonly color = model.required<string>() // signal
}
