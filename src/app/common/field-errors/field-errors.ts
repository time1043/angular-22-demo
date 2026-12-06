import { Component, input } from '@angular/core'
import { FieldState } from '@angular/forms/signals'

@Component({
  imports: [],
  selector: 'app-field-errors',
  styleUrl: './field-errors.css',
  templateUrl: './field-errors.html',
})
export class FieldErrors {
  readonly field = input.required<FieldState<unknown>>()
  readonly label = input.required<string>()
}
