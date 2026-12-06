import { Component, model } from '@angular/core'

@Component({
  imports: [],
  selector: 'app-background-color-field',
  styleUrl: './background-color-field.css',
  templateUrl: './background-color-field.html',
})
export class BackgroundColorField {
  readonly color = model.required<string>() // signal

  onColorChange(event: Event) {
    const value = (event.target as HTMLInputElement).value
    this.color.set(value)
  }
}
