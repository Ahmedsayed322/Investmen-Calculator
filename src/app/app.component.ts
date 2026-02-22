import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserInputComponent } from './investment/user-input/user-input.component';
import { InvestmentComponent } from './investment/investment.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, InvestmentComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {}
