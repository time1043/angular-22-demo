import { Component, signal } from '@angular/core'
import { RouterOutlet } from '@angular/router'

/*
 * Goal:
 * 1. Create signals and bind them to the template
 * 2. Render the list with @for + track, and an @empty placeholder
 * 3. Implement add / remove / toggle
 */

type Todo = {
  id: string
  name: string
  done: boolean
}

const todoListInitialData: Todo[] = [
  { id: '1', name: 'react', done: true },
  { id: '2', name: 'vue', done: false },
]

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  todoList = signal<Todo[]>([...todoListInitialData])

  handleToggleTodo(todoId: string) {
    this.todoList.update((todos) =>
      todos.map((todo) => (todo.id === todoId ? ({ ...todo, done: !todo.done } as Todo) : todo)),
    )
  }

  handleRemoveTodo(todoId: string) {
    this.todoList.update((todos) => todos.filter((todo) => todo.id !== todoId))
  }
}
