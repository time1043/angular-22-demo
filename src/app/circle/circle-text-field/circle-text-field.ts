import { Component, input } from '@angular/core'
import { FieldTree, FormField } from '@angular/forms/signals'

@Component({
  imports: [FormField],
  selector: 'app-circle-text-field',
  styleUrl: './circle-text-field.css',
  templateUrl: './circle-text-field.html',
})
export class CircleTextField {
  readonly text = input.required<FieldTree<string>>()
}
