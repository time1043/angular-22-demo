import { Component, computed, signal } from '@angular/core'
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
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  count = signal(0)
  doubleCount = computed(() => this.count() * 2)

  increment() {
    this.count.update((count) => count + 1)
  }
}
