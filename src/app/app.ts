import { Component, computed, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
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

@Component({
  imports: [RouterOutlet, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  backgroundColor = signal('#45d619')
  circleText = signal('Hi!')
  circleSize = signal(150)
  circleRotate = signal(0)

  circleStyles = computed(() => {
    return {
      backgroundColor: `${this.backgroundColor()}`,
      height: `${this.circleSize()}px`,
      width: `${this.circleSize()}px`,
      lineHeight: `${this.circleSize()}px`,
      transform: `rotate(${this.circleRotate()}deg)`,
    }
  })

  setCircleSize(event: Event) {
    const input = event.target as HTMLInputElement
    this.circleSize.set(Number(input.value))
  }

  setCircleRotate(event: Event) {
    const input = event.target as HTMLInputElement
    this.circleRotate.set(Number(input.value))
  }

  handleReset() {
    this.backgroundColor.set('#45d619')
    this.circleText.set('Hi!')
    this.circleSize.set(150)
    this.circleRotate.set(0)
  }
}
