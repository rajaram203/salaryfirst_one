
import { useState } from 'react';

function HraCalculator() {
  // Store editable inputs as strings so users can clear them.
  const [basic, setBasic] = useState('15000');
  const [da, setDa] = useState('0');
  const [hra, setHra] = useState('7500');
  const [rent, setRent] = useState('8000');
  const [city, setCity] = useState('50');
  const [regime, setRegime] = useState('old');

  // Safely convert input values for calculations.
  const basicAmount = Math.max(0, Number(basic) || 0);
  const daAmount = Math.max(0, Number(da) || 0);
  const hraReceived = Math.max(0, Number(hra) || 0);
  const rentPaid = Math.max(0, Number(rent) || 0);

  const salary = basicAmount + daAmount;

  const rentLimit = Math.max(0, rentPaid - salary * 0.1);
  const cityLimit = salary * (Number(city) / 100);

  const exemption =
    regime === 'old'
      ? Math.max(0, Math.min(hraReceived, rentLimit, cityLimit))
      : 0;

  const taxableHra = Math.max(0, hraReceived - exemption);

  const money = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);

  return (
    <section className="calculator-section" id="hra">
      <div className="section-heading">
        <div className="eyebrow">SALARY TOOLKIT / 02</div>
        <h2>HRA <span>Exemption Calculator</span></h2>
        <p>Estimate your monthly and annual HRA tax exemption.</p>
      </div>

      <div className="calculator-layout">
        <div className="input-panel">
          <div className="field">
            <label>Tax regime</label>
            <select
              value={regime}
              onChange={(e) => setRegime(e.target.value)}
            >
              <option value="old">Old tax regime</option>
              <option value="new">New tax regime</option>
            </select>
          </div>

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
            <label>Eligible monthly DA (₹)</label>
            <input
              type="number"
              min="0"
              value={da}
              onChange={(e) => setDa(e.target.value)}
              placeholder="Enter eligible DA"
            />
          </div>

          <div className="field">
            <label>Monthly HRA received (₹)</label>
            <input
              type="number"
              min="0"
              value={hra}
              onChange={(e) => setHra(e.target.value)}
              placeholder="Enter monthly HRA"
            />
          </div>

          <div className="field">
            <label>Monthly rent paid (₹)</label>
            <input
              type="number"
              min="0"
              value={rent}
              onChange={(e) => setRent(e.target.value)}
              placeholder="Enter monthly rent"
            />
          </div>

          <div className="field">
            <label>Location of rented accommodation</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option value="50">
                50% category (8 specified cities)
              </option>
              <option value="40">
                Other locations (40%)
              </option>
            </select>
          </div>
        </div>

        <div className="result-panel">
          <div className="result-label">
            ESTIMATED MONTHLY HRA EXEMPTION
          </div>

          <h3>
            {money(exemption)}
            <small> / month</small>
          </h3>

          <div className="result-divider" />

          <div className="result-row">
            <span>Actual HRA received</span>
            <strong>{money(hraReceived)}</strong>
          </div>

          <div className="result-row">
            <span>Rent minus 10% of salary</span>
            <strong>{money(rentLimit)}</strong>
          </div>

          <div className="result-row">
            <span>City salary limit</span>
            <strong>{money(cityLimit)}</strong>
          </div>

          <div className="result-divider" />

          <div className="result-row final-row">
            <span>Monthly exemption</span>
            <strong>{money(exemption)}</strong>
          </div>

          <div className="result-row">
            <span>Annual exemption</span>
            <strong>{money(exemption * 12)}</strong>
          </div>

          <div className="result-row">
            <span>Monthly taxable HRA</span>
            <strong>{money(taxableHra)}</strong>
          </div>

          <p className="disclaimer">
            Based on the 2026–27 rules and a consistent 12-month
            salary and rent period. DA is included only when
            eligible under the applicable rules. Actual exemption
            depends on rent paid and residential eligibility.
          </p>
        </div>
      </div>
    </section>
  );
}

export default HraCalculator;
