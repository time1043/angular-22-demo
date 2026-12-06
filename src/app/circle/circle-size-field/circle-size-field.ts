import { Component, input } from '@angular/core'
import { FieldTree, FormField } from '@angular/forms/signals'

@Component({
  imports: [FormField],
  selector: 'app-circle-size-field',
  styleUrl: './circle-size-field.css',
  templateUrl: './circle-size-field.html',
})
export class CircleSizeField {
  readonly size = input.required<FieldTree<number>>()
}
