# Loan EMI Calculator

A small React app to calculate the monthly EMI and total interest on a loan.

## Features
- Inputs: loan amount, annual interest rate, tenure (years or months)
- Validation with error messages under each field
- Output: monthly EMI, total interest, total payment
- Reset button, responsive layout

## Run locally
```bash
npm install
npm run dev
```

## Formula
```
EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
```
- P = loan amount
- r = annual rate / 12 / 100
- n = tenure in months

Total payment = EMI * n, total interest = total payment - P.
If the rate is 0%, the formula divides by zero, so EMI = P / n is used instead.

## Validation rules
| Field | Rule |
|-------|------|
| Amount | Required, ₹1,000 to ₹10,00,00,000 |
| Rate | Required, 0% to 50% |
| Tenure | Required, 1 month to 40 years |

## Folder structure
```
src/
  components/
    EMICalculator.jsx
    EMICalculator.css
  utils/
    emi.js        (EMI formula, formatting, validation)
  App.jsx
  main.jsx
```

## Possible improvements
- Amortization table
- Unit tests for the EMI function
- Live calculation as the user types