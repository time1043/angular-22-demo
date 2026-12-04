import { Component, signal } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import idolsData from '../../data/idol.json' with { type: 'json' }

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  idols = signal(idolsData)
}
