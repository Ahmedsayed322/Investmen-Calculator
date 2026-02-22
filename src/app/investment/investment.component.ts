import { Component, computed, signal } from '@angular/core';
import { UserInputComponent } from './user-input/user-input.component';
import { InvestmentService } from './investmentService';
import { investResult } from './investModel';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-investment',
  standalone: true,
  imports: [UserInputComponent, CurrencyPipe],
  templateUrl: './investment.component.html',
  styleUrl: './investment.component.css',
})
export class InvestmentComponent {
  constructor(private investmentService: InvestmentService) {}
  getResult = computed(() => this.investmentService.getDataInvestment());
  // getResult = this.investmentService.getDataInvestment.asReadonly(); //same as computed
  // showData = signal(false);
  // arrOfResults = signal<investResult[]>([]);
  // get getResult() {
  // this.arrOfResults.set(this.investmentService.getDataInvestment);
  // if (this.arrOfResults().length > 0) {
  //   this.showData.set(true);
  // }
  //   return this.investmentService.getDataInvestment;
  // }
}
