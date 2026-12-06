import { Component, inject } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { AdviceService } from './advice-service'

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  adviceService = inject(AdviceService)
  adviceResource = this.adviceService.adviceResource

  advice = this.adviceResource.value
  isLoading = this.adviceResource.isLoading
  error = this.adviceResource.error
}
