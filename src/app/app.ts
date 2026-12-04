import { Component, computed, signal } from '@angular/core'
import { RouterOutlet } from '@angular/router'

/*
 * Goal:
 * 1. Create signals and bind them to the template
 * 2. Render the list with @for + track, and an @empty placeholder
 * 3. Implement add / remove / toggle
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
