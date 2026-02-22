import { Component, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { investMode } from '../investModel';
import { InvestmentService } from '../investmentService';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent {
  // onSubmitData = output();
  duration = signal('5');
  expectedReturn = signal('1');
  annualInvestment = signal('0');
  initialInvestment = signal('0');
  investData = signal<investMode>({} as investMode);
  investService = inject(InvestmentService);
  onSubmit() {
    const investmentdata: investMode = {
      duration: +this.duration(),
      initialInvestment: +this.initialInvestment(),
      annualInvestment: +this.annualInvestment(),
      expectedReturn: +this.expectedReturn(),
    };
    this.investData.set(investmentdata);
    
    this.investService.calculateInvestmentResults(this.investData());
    ///////////////////////////////////////////
    this.duration.set('5');
    this.initialInvestment.set('0');
    this.annualInvestment.set('0');
    this.expectedReturn.set('1');
    // this.onSubmitData.emit();
  }
}
