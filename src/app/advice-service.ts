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

    this.httpClient.get<Advice>(url).subscribe((data) => {
      this.advice.set(data.slip.advice)
      this.isLoading.set(false)
    })
  }
}
