
import { useState } from 'react';

function CtcCalculator() {
  // Keep editable number inputs as strings.
  const [ctc, setCtc] = useState('390000');
  const [basicPercent, setBasicPercent] = useState(40);
  const [employerPf, setEmployerPf] = useState(true);
  const [gratuity, setGratuity] = useState(true);
  const [otherBenefits, setOtherBenefits] = useState('0');

  // Convert values safely for calculations.
  const ctcAmount = Math.max(0, Number(ctc) || 0);
  const otherBenefitsAmount = Math.max(
    0,
    Number(otherBenefits) || 0
  );

  const annualBasic = (ctcAmount * basicPercent) / 100;
  const monthlyBasic = annualBasic / 12;

  const annualEmployerPf = employerPf
    ? Math.min(annualBasic * 0.12, 21600)
    : 0;

  const annualGratuity = gratuity
    ? (annualBasic * 15) / 26 / 12
    : 0;

  const annualGross = Math.max(
    0,
    ctcAmount -
      annualEmployerPf -
      annualGratuity -
      otherBenefitsAmount
  );

  const employeePf = employerPf
    ? Math.min(annualBasic * 0.12, 21600)
    : 0;

  const monthlyGross = annualGross / 12;
  const monthlyEmployeePf = employeePf / 12;

  const monthlyTakeHome = Math.max(
    0,
    monthlyGross - monthlyEmployeePf
  );

  const money = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);

  return (
    <section className="calculator-section" id="ctc">
      <div className="section-heading">
        <div className="eyebrow">SALARY TOOLKIT / 03</div>
        <h2>
          Understand your <span>CTC breakup</span>
        </h2>
        <p>
          See how your annual package translates into estimated monthly pay.
        </p>
      </div>

      <div className="calculator-layout">
        <div className="input-panel">
          <div className="field">
            <label>Annual CTC (₹)</label>
            <input
              type="number"
              min="0"
              value={ctc}
              onChange={(e) => setCtc(e.target.value)}
              placeholder="Enter annual CTC"
            />
          </div>

          <div className="field">
            <label>
              Basic salary percentage: {basicPercent}%
            </label>
            <input
              type="range"
              min="30"
              max="60"
              value={basicPercent}
              onChange={(e) =>
                setBasicPercent(Number(e.target.value))
              }
            />
          </div>

          <div className="field">
            <label>
              <input
                type="checkbox"
                checked={employerPf}
                onChange={(e) =>
                  setEmployerPf(e.target.checked)
                }
              />
              Include employer PF in CTC
            </label>
          </div>

          <div className="field">
            <label>
              <input
                type="checkbox"
                checked={gratuity}
                onChange={(e) =>
                  setGratuity(e.target.checked)
                }
              />
              Include gratuity in CTC
            </label>
          </div>

          <div className="field">
            <label>
              Other annual benefits included in CTC (₹)
            </label>
            <input
              type="number"
              min="0"
              value={otherBenefits}
              onChange={(e) =>
                setOtherBenefits(e.target.value)
              }
              placeholder="Enter other annual benefits"
            />
          </div>
        </div>

        <div className="result-panel">
          <div className="result-label">
            ESTIMATED MONTHLY TAKE-HOME
          </div>

          <h3>
            {money(monthlyTakeHome)}
            <small> / month</small>
          </h3>

          <div className="result-divider" />

          <div className="result-row">
            <span>Annual CTC</span>
            <strong>{money(ctcAmount)}</strong>
          </div>

          <div className="result-row">
            <span>Annual gross cash salary</span>
            <strong>{money(annualGross)}</strong>
          </div>

          <div className="result-row">
            <span>Employer PF (annual)</span>
            <strong>{money(annualEmployerPf)}</strong>
          </div>

          <div className="result-row">
            <span>Gratuity (annual estimate)</span>
            <strong>{money(annualGratuity)}</strong>
          </div>

          <div className="result-row">
            <span>Employee PF (annual)</span>
            <strong>{money(employeePf)}</strong>
          </div>

          <div className="result-divider" />

          <div className="result-row final-row">
            <span>Estimated monthly take-home</span>
            <strong>{money(monthlyTakeHome)}</strong>
          </div>

          <p className="disclaimer">
            Illustrative estimate only. Actual CTC structure, PF wage ceiling,
            gratuity eligibility, tax and other deductions depend on your
            employer's salary policy and applicable law.
          </p>
        </div>
      </div>
    </section>
  );
}

export default CtcCalculator;
