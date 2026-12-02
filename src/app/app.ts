import { Component, computed, signal } from '@angular/core'
import { RouterOutlet } from '@angular/router'

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  handleSubmit(event: Event) {
    event.preventDefault()

    // vanilla formdata
    const formElement = event.target as HTMLFormElement
    const formData = new FormData(formElement)

    // formData.get(): FormDataEntryValue
    const username = formData.get('username')?.toString().trim()
    const password = formData.get('password')?.toString().trim()

    // only validate after submission ✅
    if (!username || !password) {
      alert('Please enter both username and password.')
      return
    }

    alert(`Username: ${username}\nPassword: ${password}`) // mock
    formElement.reset()
    return
  }
}
