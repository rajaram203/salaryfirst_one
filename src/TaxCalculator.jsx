
import { useState } from 'react';

function calculateSlabTax(income, slabs) {
  let tax = 0;
  let previousLimit = 0;

  for (const slab of slabs) {
    const taxableAmount = Math.max(
      0,
      Math.min(income, slab.limit) - previousLimit
    );

    tax += taxableAmount * slab.rate;
    previousLimit = slab.limit;

    if (income <= slab.limit) break;
  }

  return tax;
}

function TaxCalculator() {
  // Store editable number inputs as strings.
  const [salary, setSalary] = useState('600000');
  const [regime, setRegime] = useState('new');
  const [age, setAge] = useState('below60');
  const [resident, setResident] = useState(true);
  const [deductions, setDeductions] = useState('150000');

  // Safely convert input values.
  const salaryAmount = Math.max(0, Number(salary) || 0);

  const deductionsAmount = Math.max(
    0,
    Number(deductions) || 0
  );

  const standardDeduction =
    regime === 'new' ? 75000 : 50000;

  const eligibleDeductions =
    regime === 'old' ? deductionsAmount : 0;

  const taxableIncome = Math.max(
    0,
    salaryAmount -
      standardDeduction -
      eligibleDeductions
  );

  // Old tax regime slabs.
  const oldSlabs = {
    below60: [
      { limit: 250000, rate: 0 },
      { limit: 500000, rate: 0.05 },
      { limit: 1000000, rate: 0.20 },
      { limit: Infinity, rate: 0.30 },
    ],

    senior: [
      { limit: 300000, rate: 0 },
      { limit: 500000, rate: 0.05 },
      { limit: 1000000, rate: 0.20 },
      { limit: Infinity, rate: 0.30 },
    ],

    superSenior: [
      { limit: 500000, rate: 0 },
      { limit: 1000000, rate: 0.20 },
      { limit: Infinity, rate: 0.30 },
    ],
  };

  // New tax regime slabs for FY 2026–27.
  const newSlabs = [
    { limit: 400000, rate: 0 },
    { limit: 800000, rate: 0.05 },
    { limit: 1200000, rate: 0.10 },
    { limit: 1600000, rate: 0.15 },
    { limit: 2000000, rate: 0.20 },
    { limit: 2400000, rate: 0.25 },
    { limit: Infinity, rate: 0.30 },
  ];

  // Non-residents use the below-60 old-regime slabs.
  const oldSlabCategory = resident ? age : 'below60';

  const taxBeforeRebate =
    regime === 'new'
      ? calculateSlabTax(taxableIncome, newSlabs)
      : calculateSlabTax(
          taxableIncome,
          oldSlabs[oldSlabCategory]
        );

  // Section 87A rebate and marginal relief.
  let rebate = 0;
  let marginalRelief = 0;

  if (resident && regime === 'new') {
    if (taxableIncome <= 1200000) {
      rebate = Math.min(taxBeforeRebate, 60000);
    } else {
      marginalRelief = Math.max(
        0,
        taxBeforeRebate - (taxableIncome - 1200000)
      );
    }
  }

  if (
    resident &&
    regime === 'old' &&
    taxableIncome <= 500000
  ) {
    rebate = Math.min(taxBeforeRebate, 12500);
  }

  const taxAfterRebate = Math.max(
    0,
    taxBeforeRebate - rebate - marginalRelief
  );

  // Health and education cess.
  const cess = taxAfterRebate * 0.04;

  const totalTax = taxAfterRebate + cess;

  const monthlyTax = totalTax / 12;

  const effectiveRate =
    salaryAmount > 0
      ? (totalTax / salaryAmount) * 100
      : 0;

  const money = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);

  return (
    <section className="calculator-section" id="tax">
      <div className="section-heading">
        <div className="eyebrow">SALARY TOOLKIT / 05</div>

        <h2>
          Calculate your <span>income tax</span>
        </h2>

        <p>
          Compare tax regimes and estimate your annual tax liability.
        </p>
      </div>

      <div className="calculator-layout">
        <div className="input-panel">
          <div className="field">
            <label>Tax year</label>
            <input value="2026–27" readOnly />
          </div>

          <div className="field">
            <label>Annual gross salary (₹)</label>

            <input
              type="number"
              min="0"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              placeholder="Enter annual salary"
            />
          </div>

          <div className="field">
            <label>Tax regime</label>

            <select
              value={regime}
              onChange={(e) => setRegime(e.target.value)}
            >
              <option value="new">New tax regime</option>
              <option value="old">Old tax regime</option>
            </select>
          </div>

          <div className="field">
            <label>
              Are you a resident individual for income-tax purposes?
            </label>

            <select
              value={resident ? 'yes' : 'no'}
              onChange={(e) =>
                setResident(e.target.value === 'yes')
              }
            >
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          {regime === 'old' && resident && (
            <div className="field">
              <label>Age category</label>

              <select
                value={age}
                onChange={(e) => setAge(e.target.value)}
              >
                <option value="below60">Below 60 years</option>
                <option value="senior">60 to 79 years</option>
                <option value="superSenior">
                  80 years or above
                </option>
              </select>
            </div>
          )}

          {regime === 'old' && (
            <div className="field">
              <label>
                Eligible annual deductions and exemptions (₹)
              </label>

              <input
                type="number"
                min="0"
                value={deductions}
                onChange={(e) =>
                  setDeductions(e.target.value)
                }
                placeholder="Enter eligible deductions"
              />

              <p className="input-hint">
                Enter eligible deductions such as 80C, 80D and
                HRA exemption. Enter only amounts you can claim.
              </p>
            </div>
          )}

          <p className="input-hint">
            Standard deduction: {money(standardDeduction)}.
            It is applied automatically.
          </p>
        </div>

        <div className="result-panel">
          <div className="result-label">
            ESTIMATED ANNUAL TAX
          </div>

          <h3>{money(totalTax)}</h3>

          <div className="result-divider" />

          <div className="result-row">
            <span>Annual gross salary</span>
            <strong>{money(salaryAmount)}</strong>
          </div>

          <div className="result-row">
            <span>Standard deduction</span>
            <strong>- {money(standardDeduction)}</strong>
          </div>

          {regime === 'old' && (
            <div className="result-row">
              <span>Other eligible deductions</span>
              <strong>- {money(eligibleDeductions)}</strong>
            </div>
          )}

          <div className="result-row">
            <span>Taxable income</span>
            <strong>{money(taxableIncome)}</strong>
          </div>

          <div className="result-divider" />

          <div className="result-row">
            <span>Tax before rebate</span>
            <strong>{money(taxBeforeRebate)}</strong>
          </div>

          <div className="result-row">
            <span>Section 87A rebate</span>
            <strong>- {money(rebate)}</strong>
          </div>

          {marginalRelief > 0 && (
            <div className="result-row">
              <span>Marginal relief</span>
              <strong>- {money(marginalRelief)}</strong>
            </div>
          )}

          <div className="result-row">
            <span>Health &amp; education cess (4%)</span>
            <strong>{money(cess)}</strong>
          </div>

          <div className="result-divider" />

          <div className="result-row final-row">
            <span>Total annual tax</span>
            <strong>{money(totalTax)}</strong>
          </div>

          <div className="annual-box">
            <span>Estimated monthly tax provision</span>
            <strong>{money(monthlyTax)}</strong>
          </div>

          <div className="result-row">
            <span>Effective tax rate on gross salary</span>
            <strong>{effectiveRate.toFixed(2)}%</strong>
          </div>

          <p className="disclaimer">
            Estimate for ordinary salary income under the 2026–27
            rules. Assumes standard deduction eligibility and the
            selected residency status. Special-rate income,
            surcharge, other income and individual-specific
            adjustments are not included. Verify before filing
            or making tax decisions.
          </p>
        </div>
      </div>
    </section>
  );
}

export default TaxCalculator;
