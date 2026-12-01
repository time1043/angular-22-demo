import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  template: `
    <h1>Hello from {{ name }}!</h1>
    <a target="_blank" href="https://angular.dev/overview">
      Learn more about Angular
    </a>
    <button (click)="counter.set(counter() - 1)">--</button>
    <span> Counter: {{ counter() }} </span>
    <button (click)="counter.set(counter() + 1)">++</button>

    <input (change)="inputText = ''" />
    <p>{{ inputText }}</p>
  `,
})
export class App {
  // plain property
  name = 'Angular';
  // signal
  counter = signal(0);

  inputText = "oswin"
}

bootstrapApplication(App);
