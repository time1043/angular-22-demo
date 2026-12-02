import { Component, computed, signal } from '@angular/core'
import { RouterOutlet } from '@angular/router'

@Component({
  imports: [RouterOutlet],
  selector: 'app-root', // <app-root></app-root>
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
