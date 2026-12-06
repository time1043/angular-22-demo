import { HttpClient } from '@angular/common/http'
import { inject, Service, signal } from '@angular/core'
import { rxResource } from '@angular/core/rxjs-interop'
import { catchError, finalize, map, of, retry } from 'rxjs'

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

  adviceResource = rxResource({
    defaultValue: 'Try to get some advices',

    // Observable<string>
    stream: () =>
      this.httpClient.get<Advice>(url, { timeout: 1000 }).pipe(
        retry({ count: 2, delay: 800 }),
        map((response) => response.slip.advice),
      ),
  })

  getAdvice() {
    this.adviceResource.reload()
  }
}
