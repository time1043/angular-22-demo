import { Component, inject, OnInit } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { AdviceService } from './advice-service'
import { Profile } from './profile/profile'

@Component({
  imports: [RouterOutlet, Profile],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  ngOnInit(): void {
    this.adviceService.getAdvice()
  }

  adviceService = inject(AdviceService)
  advice = this.adviceService.advice
  isLoading = this.adviceService.isLoading
}
