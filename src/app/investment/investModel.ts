export interface investMode {
  duration: number;
  expectedReturn: number;
  annualInvestment: number;
  initialInvestment: number;
}
export interface investResult{
  
    year: number;
    interest: number;
    valueEndOfYear: number;
    annualInvestment: number;
    totalInterest: number;
    totalAmountInvested: number;
  }
