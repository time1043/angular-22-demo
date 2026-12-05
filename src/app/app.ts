import { Component, computed, signal } from '@angular/core'
import { form, FormField, minLength, pattern, required } from '@angular/forms/signals'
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

const todoInitialData: Todo = {
  id: String(Date.now()), // call once, always the same one 🐛
  name: '',
  done: false,
}

@Component({
  imports: [RouterOutlet, FormField],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  todoList = signal<Todo[]>([...todoListInitialData])
  sortedTodoList = computed(() => {
    const todos = this.todoList()
    return [...todos.filter((t) => !t.done), ...todos.filter((t) => t.done)]
  })

  todoModel = signal<Todo>({ ...todoInitialData })
  todoForm = form(this.todoModel, (schemaPath) => {
    required(schemaPath.name, { message: 'name is required' })
    minLength(schemaPath.name, 2, { message: 'name must be at least 2 characters' })
    pattern(schemaPath.name, /\S/, { message: 'name cannot consist entirely of spaces' })
  })

  handleToggleTodo(todoId: string) {
    this.todoList.update((todos) =>
      todos.map((todo) => (todo.id === todoId ? ({ ...todo, done: !todo.done } as Todo) : todo)),
    )
  }

  handleRemoveTodo(todoId: string) {
    this.todoList.update((todos) => todos.filter((todo) => todo.id !== todoId))
  }

  handleAddTodo() {
    if (this.todoForm().invalid()) return

    const newTodo: Todo = {
      ...this.todoForm().value(),
      id: String(Date.now()), // 🔧
      name: this.todoForm().value().name.trim(),
    }
    this.todoList.update((todos) => [...todos, newTodo])

    this.todoForm().value.set({ ...todoInitialData })
  }
}
