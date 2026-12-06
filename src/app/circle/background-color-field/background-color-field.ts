import { Component, input, output } from '@angular/core'

@Component({
  imports: [],
  selector: 'app-background-color-field',
  styleUrl: './background-color-field.css',
  templateUrl: './background-color-field.html',
})
export class BackgroundColorField {
  readonly color = input.required<string>() // signal - prop: parent -> children
  readonly colorChange = output<string>() // emit: parent <- children

  onColorChange(event: Event) {
    const value = (event.target as HTMLInputElement).value
    this.colorChange.emit(value)
  }
}
