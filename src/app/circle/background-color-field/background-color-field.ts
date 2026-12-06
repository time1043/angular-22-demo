import { Component, input } from '@angular/core'
import { FieldTree, FormField } from '@angular/forms/signals'

@Component({
  imports: [FormField],
  selector: 'app-background-color-field',
  styleUrl: './background-color-field.css',
  templateUrl: './background-color-field.html',
})
export class BackgroundColorField {
  readonly color = input.required<FieldTree<string>>()
}
