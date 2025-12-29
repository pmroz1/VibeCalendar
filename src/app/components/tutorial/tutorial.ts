import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { OnboardingService } from '../../services/onboarding';

@Component({
  selector: 'app-tutorial',
  standalone: true,
  imports: [ButtonModule, CardModule],
  templateUrl: './tutorial.html',
  styleUrl: './tutorial.scss'
})
export class TutorialComponent {
  private onboardingService = inject(OnboardingService);

  complete() {
    this.onboardingService.completeOnboarding();
  }
}
