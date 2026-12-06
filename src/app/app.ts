import { Component, OnInit, signal } from '@angular/core'
import { RouterOutlet } from '@angular/router'

// https://api.adviceslip.com/
const url = 'https://api.adviceslip.com/advice'

type Advice = {
  slip: {
    id: number
    advice: string
  }
}

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  ngOnInit(): void {
    this.getAdvice()
  }

  advice = signal('Try to get some advices')
  isLoading = signal(false)

  async getAdvice() {
    this.isLoading.set(true)

    const response = await fetch(url)
    const data = (await response.json()) as Advice

    this.advice.set(data.slip.advice)
    this.isLoading.set(false)
  }
}
