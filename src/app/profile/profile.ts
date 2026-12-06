import { Component, inject } from '@angular/core'
import { AdviceService } from '../advice-service'

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  adviceService = inject(AdviceService)
  advice = this.adviceService.advice
  isLoading = this.adviceService.isLoading
}
