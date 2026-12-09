
import { useState } from "react";

function App() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [tenure, setTenure] = useState("");

  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);

  const calculateEMI = () => {
    const principal = Number(loanAmount);
    const monthlyRate = Number(interestRate) / 12 / 100;
    const months = Number(tenure) * 12;

    if (
      loanAmount === "" ||
      interestRate === "" ||
      tenure === "" ||
      !Number.isFinite(principal) ||
      principal <= 0 ||
      !Number.isFinite(Number(interestRate)) ||
      Number(interestRate) < 0 ||
      !Number.isFinite(months) ||
      months <= 0
    ) {
      alert("Please enter valid loan details");
      return;
    }

    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      emi =
        (principal * monthlyRate *
          Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setEmi(emi);
    setTotalInterest(totalInterest);
    setTotalPayment(totalPayment);
  };

  return (
    <div className="container">
      <h1>Loan EMI Calculator</h1>
      <p>Calculate your monthly loan EMI easily.</p>
<div className="input-section">
      <div>
        <label>Loan Amount (₹)</label>
        <input
          type="number"
          value={loanAmount}
          placeholder="Enter loan amount"
          onChange={(e) => setLoanAmount(e.target.value)}
        />
      </div>

      <div>
        <label>Interest Rate (% per year)</label>
        <input
          type="number"
          value={interestRate}
          placeholder="Enter interest rate"
          onChange={(e) => setInterestRate(e.target.value)}
        />
      </div>

      <div>
        <label>Loan Tenure (Years)</label>
        <input
          type="number"
          value={tenure}
          placeholder="Enter tenure in years"
          onChange={(e) => setTenure(e.target.value)}
        />
      </div>
      </div>

      <button className="calculate-btn" onClick={calculateEMI}>
  Calculate EMI
</button>

      {emi !== null && (
        <div className="result-section">
          <h2>Loan Summary</h2>
          <p>Monthly EMI: ₹{emi.toFixed(2)}</p>
          <p>Total Interest: ₹{totalInterest.toFixed(2)}</p>
          <p>Total Payment: ₹{totalPayment.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}

export default App;
