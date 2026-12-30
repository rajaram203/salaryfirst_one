
import { useState } from 'react';

function PfCalculator() {
  // Editable inputs are stored as strings.
  const [basic, setBasic] = useState('15000');
  const [da, setDa] = useState('0');
  const [retainingAllowance, setRetainingAllowance] = useState('0');
  const [wageCeiling, setWageCeiling] = useState('25000');
  const [epsEligible, setEpsEligible] = useState(true);
  const [balance, setBalance] = useState('0');
  const [years, setYears] = useState(20);
  const [interest, setInterest] = useState('8.25');

  // Safely convert editable inputs.
  const basicAmount = Math.max(0, Number(basic) || 0);
  const daAmount = Math.max(0, Number(da) || 0);

  const retainingAllowanceAmount = Math.max(
    0,
    Number(retainingAllowance) || 0
  );

  const wageCeilingAmount = Math.max(
    0,
    Number(wageCeiling) || 0
  );

  const balanceAmount = Math.max(
    0,
    Number(balance) || 0
  );

  const interestRate = Math.max(
    0,
    Math.min(20, Number(interest) || 0)
  );

  // Simplified PF wage calculation.
  const totalPfWages =
    basicAmount + daAmount + retainingAllowanceAmount;

  const pfWages = Math.min(
    totalPfWages,
    wageCeilingAmount
  );

  // Employee and employer contributions.
  const employeeContribution = pfWages * 0.12;

  const employerContribution = pfWages * 0.12;

  // EPS is allocated from the employer's contribution.
  const epsContribution = epsEligible
    ? pfWages * 0.0833
    : 0;

  // Remaining employer contribution goes to EPF.
  const employerEpf = Math.max(
    0,
    employerContribution - epsContribution
  );

  // Total monthly amount credited to EPF.
  // EPS is excluded from the EPF balance.
  const monthlyEpf =
    employeeContribution + employerEpf;

  // Estimate EPF corpus using monthly running balances
  // and annual interest crediting.
  let corpus = balanceAmount;

  let accruedInterest = 0;

  const monthlyRate = interestRate / 1200;

  const months = years * 12;

  for (let i = 0; i < months; i++) {
    // Interest accrues on the opening monthly balance.
    accruedInterest += corpus * monthlyRate;

    // Current month's contribution is added after
    // interest calculation, so it earns interest
    // from the following month.
    corpus += monthlyEpf;

    // Credit accumulated interest at the end of each year.
    if ((i + 1) % 12 === 0) {
      corpus += Math.round(accruedInterest);
      accruedInterest = 0;
    }
  }

  const totalContributions = monthlyEpf * months;

  const interestEarned = Math.max(
    0,
    corpus - balanceAmount - totalContributions
  );

  const money = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);

  return (
    <section className="calculator-section" id="pf">
      <div className="section-heading">
        <div className="eyebrow">SALARY TOOLKIT / 04</div>

        <h2>
          Calculate your <span>PF contributions</span>
        </h2>

        <p>
          Understand your monthly EPF contributions and estimated
          long-term savings.
        </p>
      </div>

      <div className="calculator-layout">
        <div className="input-panel">

          <div className="field">
            <label>Monthly basic salary (₹)</label>

            <input
              type="number"
              min="0"
              value={basic}
              onChange={(e) => setBasic(e.target.value)}
              placeholder="Enter basic salary"
            />
          </div>

          <div className="field">
            <label>Monthly eligible DA (₹)</label>

            <input
              type="number"
              min="0"
              value={da}
              onChange={(e) => setDa(e.target.value)}
              placeholder="Enter eligible DA"
            />
          </div>

          <div className="field">
            <label>Monthly retaining allowance (₹)</label>

            <input
              type="number"
              min="0"
              value={retainingAllowance}
              onChange={(e) =>
                setRetainingAllowance(e.target.value)
              }
              placeholder="Enter retaining allowance"
            />
          </div>

          <div className="field">
            <label>Monthly PF wage cap used (₹)</label>

            <input
              type="number"
              min="0"
              value={wageCeiling}
              onChange={(e) =>
                setWageCeiling(e.target.value)
              }
              placeholder="Enter PF wage cap"
            />

            <p className="input-hint">
              Default statutory ceiling: ₹25,000.
              Existing higher-wage contribution arrangements
              may require a different value.
            </p>
          </div>

          <div className="field">
            <label>
              <input
                type="checkbox"
                checked={epsEligible}
                onChange={(e) =>
                  setEpsEligible(e.target.checked)
                }
              />
              Assume employer EPS pension contribution applies
            </label>
          </div>

          <div className="field">
            <label>Existing EPF balance (₹)</label>

            <input
              type="number"
              min="0"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              placeholder="Enter existing EPF balance"
            />
          </div>

          <div className="field">
            <label>
              Investment period: {years} years
            </label>

            <input
              type="range"
              min="1"
              max="40"
              value={years}
              onChange={(e) =>
                setYears(Number(e.target.value))
              }
            />
          </div>

          <div className="field">
            <label>Assumed annual interest rate (%)</label>

            <input
              type="number"
              min="0"
              max="20"
              step="0.05"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              placeholder="Enter interest rate"
            />
          </div>

        </div>

        <div className="result-panel">
          <div className="result-label">
            ESTIMATED FUTURE EPF BALANCE
          </div>

          <h3>{money(corpus)}</h3>

          <div className="result-divider" />

          <div className="result-row">
            <span>PF wage considered</span>
            <strong>{money(pfWages)}</strong>
          </div>

          <div className="result-row">
            <span>Employee contribution (12%)</span>
            <strong>{money(employeeContribution)}</strong>
          </div>

          <div className="result-row">
            <span>Employer contribution (12%)</span>
            <strong>{money(employerContribution)}</strong>
          </div>

          <div className="result-row">
            <span>Employer EPF share</span>
            <strong>{money(employerEpf)}</strong>
          </div>

          <div className="result-row">
            <span>Employer EPS share</span>
            <strong>{money(epsContribution)}</strong>
          </div>

          <div className="result-divider" />

          <div className="result-row final-row">
            <span>Total monthly EPF credit</span>
            <strong>{money(monthlyEpf)}</strong>
          </div>

          <div className="result-row">
            <span>
              Total contributions over {years} years
            </span>
            <strong>{money(totalContributions)}</strong>
          </div>

          <div className="result-row">
            <span>Estimated interest earned</span>
            <strong>{money(interestEarned)}</strong>
          </div>

          <p className="disclaimer">
            Illustration only. Assumes constant monthly wages,
            contributions and interest rate, with no withdrawals.
            Interest is estimated using monthly running balances
            and annual interest crediting. Actual EPF interest,
            contribution rounding, wage eligibility and EPS
            membership depend on applicable EPFO rules and
            individual circumstances. EPS is a pension
            contribution and is not included in the EPF balance.
          </p>
        </div>
      </div>
    </section>
  );
}

export default PfCalculator;
