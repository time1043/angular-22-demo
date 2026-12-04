import { Component, signal } from '@angular/core'
import { form, FormField, minLength, pattern, required } from '@angular/forms/signals'
import { RouterOutlet } from '@angular/router'

interface LoginData {
  username: string
  password: string
}

@Component({
  imports: [RouterOutlet, FormField],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  loginModel = signal<LoginData>({
    username: '',
    password: '',
  })
  // form(): FieldTree
  loginForm = form(this.loginModel, (schemaPath) => {
    // validate ✅
    required(schemaPath.username, { message: 'Username is required' })
    minLength(schemaPath.username, 2, { message: 'Username must be at least 2 characters' })
    pattern(schemaPath.username, /\S/, { message: 'Username cannot consist entirely of spaces' })

    required(schemaPath.password, { message: 'Password is required' })
    minLength(schemaPath.password, 6, { message: 'Password must be at least 6 characters' })
    pattern(schemaPath.password, /\S/, { message: 'Password cannot consist entirely of spaces' })
  })

  handleSubmit(event: Event) {
    event.preventDefault()

    // mock submit
    alert(JSON.stringify(this.loginForm().value()))

    // reset ui
    // this.loginForm().reset()
    this.loginForm().value.set({ username: '', password: '' })
    // this.loginModel.set({ username: '', password: '' })
    return
  }
}
