import { HttpClient } from '@angular/common/http'
import { Component, inject, OnInit, signal } from '@angular/core'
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

  private httpClient = inject(HttpClient)

  advice = signal('Try to get some advices')
  isLoading = signal(false)

  getAdvice() {
    this.isLoading.set(true)

    this.httpClient.get<Advice>(url).subscribe((data) => {
      this.advice.set(data.slip.advice)
      this.isLoading.set(false)
    })
  }
}
