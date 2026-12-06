import { HttpClient } from '@angular/common/http'
import { inject, Service, signal } from '@angular/core'

// https://api.adviceslip.com/
const url = 'https://api.adviceslip.com/advice'

type Advice = {
  slip: {
    id: number
    advice: string
  }
}

@Service()
export class AdviceService {
  private httpClient = inject(HttpClient)

  advice = signal('Try to get some advices')
  isLoading = signal(false)

  getAdvice() {
    this.isLoading.set(true)

    // get<Advice>(): Observable<Advice> - rxjs
    this.httpClient.get<Advice>(url, { timeout: 1000 }).subscribe({
      next: (data) => {
        this.advice.set(data.slip.advice)
        this.isLoading.set(false)
      },
      error: (err) => {
        console.log(err.message) // 'Http failure response for https://api.adviceslip.com/advice: 0 undefined'
        this.advice.set('timeout')
        this.isLoading.set(false)
      },
    })
  }
}
