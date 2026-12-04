import { Component, computed, signal } from '@angular/core'
import { form, FormField } from '@angular/forms/signals'
import { RouterOutlet } from '@angular/router'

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

@Component({
  imports: [RouterOutlet, FormField],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  circleModel = signal<CircleData>({
    backgroundColor: '#45d619',
    circleText: 'Hi!',
    circleSize: 150,
    circleRotate: 0,
  })
  circleForm = form(this.circleModel)

  circleStyles = computed(() => {
    return {
      backgroundColor: `${this.circleForm.backgroundColor().value()}`,
      height: `${this.circleForm.circleSize().value()}px`,
      width: `${this.circleForm.circleSize().value()}px`,
      lineHeight: `${this.circleForm.circleSize().value()}px`,
      transform: `rotate(${this.circleForm.circleRotate().value()}deg)`,
    }
  })
}
