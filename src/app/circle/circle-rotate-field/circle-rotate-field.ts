import { FieldErrors } from '@/app/common/field-errors/field-errors'
import { Component, input } from '@angular/core'
import { FieldTree, FormField } from '@angular/forms/signals'

@Component({
  imports: [FormField, FieldErrors],
  selector: 'app-circle-rotate-field',
  styleUrl: './circle-rotate-field.css',
  templateUrl: './circle-rotate-field.html',
})
export class CircleRotateField {
  readonly rotate = input.required<FieldTree<number>>()
}
