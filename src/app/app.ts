import { Component, computed, signal } from '@angular/core'
import { RouterOutlet } from '@angular/router'

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  username = signal('')
  password = signal('')

  handleSubmit(event: Event) {
    event.preventDefault()

    alert(`Username: ${this.username()}\nPassword: ${this.password()}`) // mock
    this.username.set('')
    this.password.set('')
    return
  }
}
