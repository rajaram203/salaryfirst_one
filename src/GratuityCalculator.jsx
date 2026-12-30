
import { useState } from 'react';

function GratuityCalculator() {
  const [monthlyWages, setMonthlyWages] = useState('20000');
  const [years, setYears] = useState('5');
  const [months, setMonths] = useState(0);
  const [employmentType, setEmploymentType] = useState('regular');

  const wages = Math.max(0, Number(monthlyWages) || 0);

  const serviceYears = Math.max(
    0,
    Math.floor(Number(years) || 0)
  );

  const serviceMonths = Math.min(
    11,
    Math.max(0, Number(months) || 0)
  );

  const totalServiceMonths =
    serviceYears * 12 + serviceMonths;

  const isFixedTerm = employmentType === 'fixed';

  // Usual statutory eligibility thresholds.
  // Regular employees: generally 5 years.
  // Fixed-term employees: at least 1 year under the contract.
  const eligibilityMet = isFixedTerm
    ? totalServiceMonths >= 12
    : totalServiceMonths >= 60;

  // For both categories, a period exceeding 6 months
  // is counted as an additional year for this estimate.
  const qualifyingYears = eligibilityMet
    ? serviceYears + (serviceMonths > 6 ? 1 : 0)
    : 0;

  const estimatedGratuity =
    wages * 15 / 26 * qualifyingYears;

  const maximumGratuity = 2000000;

  const gratuity = Math.min(
    estimatedGratuity,
    maximumGratuity
  );

  const exceedsLimit =
    estimatedGratuity > maximumGratuity;

  const money = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);

  const eligibilityMessage = eligibilityMet
    ? 'The usual service threshold has been met. Actual eligibility depends on the applicable law and employment circumstances.'
    : isFixedTerm
      ? 'Fixed-term gratuity generally requires at least one year of service under the contract.'
      : 'Regular employees generally need at least five years of continuous service, subject to statutory exceptions.';

  return (
    <section className="calculator-section" id="gratuity">
      <div className="section-heading">
        <div className="eyebrow">SALARY TOOLKIT / 06</div>
        <h2>
          Gratuity <span>Calculator</span>
        </h2>
        <p>
          Estimate your gratuity based on your last-drawn
          statutory wages and service period.
        </p>
      </div>

      <div className="calculator-layout">
        <div className="input-panel">
          <div className="field">
            <label>Employment category</label>
            <select
              value={employmentType}
              onChange={(e) =>
                setEmploymentType(e.target.value)
              }
            >
              <option value="regular">
                Regular employee
              </option>
              <option value="fixed">
                Fixed-term employee
              </option>
            </select>
          </div>

          <div className="field">
            <label>Monthly wages for gratuity (₹)</label>
            <input
              type="number"
              min="0"
              value={monthlyWages}
              onChange={(e) =>
                setMonthlyWages(e.target.value)
              }
              placeholder="Enter monthly wages"
            />
          </div>

          <div className="field">
            <label>Completed years of service</label>
            <input
              type="number"
              min="0"
              step="1"
              value={years}
              onChange={(e) =>
                setYears(e.target.value)
              }
              placeholder="Enter completed years"
            />
          </div>

          <div className="field">
            <label>Additional months of service</label>
            <select
              value={months}
              onChange={(e) =>
                setMonths(Number(e.target.value))
              }
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i} value={i}>
                  {i} months
                </option>
              ))}
            </select>
          </div>

          <p className="disclaimer">
            Enter the monthly wage amount applicable for
            gratuity calculation, not your full CTC or
            take-home salary. The statutory definition of
            wages may require adjustments to certain
            salary components.
          </p>
        </div>

        <div className="result-panel">
          <div className="result-label">
            ESTIMATED GRATUITY
          </div>

          <h3>{money(gratuity)}</h3>

          <div className="result-divider" />

          <div className="result-row">
            <span>Monthly wages entered</span>
            <strong>{money(wages)}</strong>
          </div>

          <div className="result-row">
            <span>Service period entered</span>
            <strong>
              {serviceYears} years, {serviceMonths} months
            </strong>
          </div>

          <div className="result-row">
            <span>Qualifying years used</span>
            <strong>{qualifyingYears}</strong>
          </div>

          <div className="result-divider" />

          <div className="result-row final-row">
            <span>Estimated gratuity</span>
            <strong>{money(gratuity)}</strong>
          </div>

          <div className="result-row">
            <span>Maximum considered</span>
            <strong>{money(maximumGratuity)}</strong>
          </div>

          {!eligibilityMet && (
            <p className="disclaimer">
              {eligibilityMessage}
            </p>
          )}

          {eligibilityMet && (
            <p className="disclaimer">
              {eligibilityMessage}
            </p>
          )}

          {exceedsLimit && (
            <p className="disclaimer">
              The estimated amount exceeds the ₹20 lakh
              ceiling considered here. The result has
              been capped.
            </p>
          )}

          <p className="disclaimer">
            This is an indicative estimate, not a
            confirmation of eligibility or the amount
            payable. Special circumstances, employer
            benefits, statutory wage components and
            applicable rules may change the final amount.
          </p>
        </div>
      </div>
    </section>
  );
}

export default GratuityCalculator;
