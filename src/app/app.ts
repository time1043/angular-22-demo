import { Component, signal } from '@angular/core'
import { form, FormField, minLength, required } from '@angular/forms/signals'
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

    required(schemaPath.password, { message: 'Password is required' })
    minLength(schemaPath.password, 6, { message: 'Password must be at least 6 characters' })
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
