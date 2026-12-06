import { Component, input } from '@angular/core'

@Component({
  imports: [],
  selector: 'app-background-color-field',
  styleUrl: './background-color-field.css',
  templateUrl: './background-color-field.html',
})
export class BackgroundColorField {
  readonly color = input.required<string>() // signal - prop
}
