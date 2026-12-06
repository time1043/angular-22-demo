import { Component, computed, signal } from '@angular/core'
import { form, max, min } from '@angular/forms/signals'
import { RouterOutlet } from '@angular/router'
import { BackgroundColorField } from './circle/background-color-field/background-color-field'
import { CircleRotateField } from './circle/circle-rotate-field/circle-rotate-field'
import { CircleSizeField } from './circle/circle-size-field/circle-size-field'
import { CircleTextField } from './circle/circle-text-field/circle-text-field'
import { FieldErrors } from './common/field-errors/field-errors'

/*
 * Goal:
 * 1. Separate the template into html file
 * 2. Create several signals, bind them with the template
 * 3. Bind the style of circle box with the signals
 * Hint: {
      width: `${this.size()}px`,
      height: `${this.size()}px`,
      backgroundColor: `${this.color()}`,
      transform: `rotate(${this.rotate()}deg)`,
    }
 * 4. Implement the reset button
 */

interface CircleData {
  backgroundColor: string
  circleText: string
  circleSize: number
  circleRotate: number
}

const circleDataInitialValue: CircleData = {
  backgroundColor: '#45d619',
  circleText: 'Hi!',
  circleSize: 150,
  circleRotate: 0,
}

@Component({
  imports: [
    RouterOutlet,
    BackgroundColorField,
    CircleTextField,
    CircleSizeField,
    CircleRotateField,
    FieldErrors,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  circleModel = signal<CircleData>({ ...circleDataInitialValue })
  circleForm = form(this.circleModel, (schemaPath) => {
    min(schemaPath.circleSize, 0, { message: 'circleSize should be positive' })

    min(schemaPath.circleRotate, 0, { message: 'circleRotate should be positive' })
    max(schemaPath.circleRotate, 360, { message: 'circleRotate should be less than 360' })
  })

  circleStyles = computed(() => {
    return {
      backgroundColor: `${this.circleForm.backgroundColor().value()}`,
      height: `${this.circleForm.circleSize().value()}px`,
      width: `${this.circleForm.circleSize().value()}px`,
      lineHeight: `${this.circleForm.circleSize().value()}px`,
      transform: `rotate(${this.circleForm.circleRotate().value()}deg)`,
    }
  })

  handleReset() {
    this.circleForm().value.set({ ...circleDataInitialValue })
  }
}
