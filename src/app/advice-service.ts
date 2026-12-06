import { HttpClient } from '@angular/common/http'
import { inject, Service, signal } from '@angular/core'
import { catchError, finalize, map, of, retry, tap } from 'rxjs'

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
    this.httpClient
      .get<Advice>(url, { timeout: 1000 })
      // Define via pipe
      .pipe(
        // retry, map, catchError, finalize
        retry({ count: 2, delay: 800 }),
        // tap({
        //   error: (err) => console.log('tap:error: ', err.message),
        //   next: (data) => console.log('tap:next: ', data),
        // }),
        map((response) => response.slip.advice),
        catchError((err) => {
          console.log(err.message)
          return of(`timeout`)
        }),
        finalize(() => this.isLoading.set(false)), // write once ✅
      )
      // Trigger via subscribe
      .subscribe((data) => {
        this.advice.set(data) // data: string - response.slip.advice
      })
  }
}
