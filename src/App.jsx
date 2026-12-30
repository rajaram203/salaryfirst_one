
import HraCalculator from './HraCalculator';
import CtcCalculator from './CtcCalculator';
import PfCalculator from './PfCalculator';
import TaxCalculator from './TaxCalculator';
import GratuityCalculator from './GratuityCalculator';
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Keep editable number inputs as strings so Backspace works correctly.
  const [gross, setGross] = useState('21500');
  const [basicPercent, setBasicPercent] = useState(50);
  const [pf, setPf] = useState('1290');
  const [professionalTax, setProfessionalTax] = useState('200');
  const [otherDeductions, setOtherDeductions] = useState('0');

  const [activeTool, setActiveTool] = useState('salary');
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Show Back to Top button only after scrolling.
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 350);
    };

    window.addEventListener('scroll', handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Convert input values safely for calculations.
  const grossAmount = Math.max(0, Number(gross) || 0);
  const pfAmount = Math.max(0, Number(pf) || 0);
  const professionalTaxAmount = Math.max(
    0,
    Number(professionalTax) || 0
  );
  const otherDeductionsAmount = Math.max(
    0,
    Number(otherDeductions) || 0
  );

  const basic = (grossAmount * basicPercent) / 100;
  const hra = basic * 0.4;

  const totalDeductions =
    pfAmount + professionalTaxAmount + otherDeductionsAmount;

  const inHand = Math.max(0, grossAmount - totalDeductions);

  const money = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);

  const tools = [
    {
      id: 'salary',
      icon: '💰',
      title: 'In-hand Salary',
      description: 'Find out how much salary you actually receive.',
      tag: 'POPULAR',
    },
    {
      id: 'hra',
      icon: '🏠',
      title: 'HRA Calculator',
      description: 'Calculate your house rent allowance exemption.',
      tag: 'TAX SAVINGS',
    },
    {
      id: 'ctc',
      icon: '📊',
      title: 'CTC Breakup',
      description: 'Understand your CTC and monthly take-home.',
      tag: 'SALARY',
    },
    {
      id: 'pf',
      icon: '🏦',
      title: 'PF Calculator',
      description: 'Estimate your PF contributions and savings.',
      tag: 'SAVINGS',
    },
    {
      id: 'tax',
      icon: '🧾',
      title: 'Income Tax',
      description: 'Estimate your income tax under both regimes.',
      tag: 'TAX',
    },
    {
      id: 'gratuity',
      icon: '🎁',
      title: 'Gratuity Calculator',
      description: 'Estimate your gratuity based on your service.',
      tag: 'EMPLOYEE BENEFIT',
    },
  ];

  const activeToolInfo = tools.find(
    (tool) => tool.id === activeTool
  );

  const openWorkspace = (toolId) => {
    setActiveTool(toolId);

    setTimeout(() => {
      document.getElementById('workspace')?.scrollIntoView({
        behavior: 'smooth',
      });
    }, 0);
  };

  const renderCalculator = () => {
    switch (activeTool) {
      case 'salary':
        return (
          <section className="calculator-section" id="calculator">
            <div className="calculator-layout">
              <div className="input-panel">
                <div className="field">
                  <label htmlFor="gross">
                    Monthly gross salary (₹)
                  </label>
                  <input
                    id="gross"
                    type="number"
                    min="0"
                    value={gross}
                    onChange={(e) => setGross(e.target.value)}
                    placeholder="Enter gross salary"
                  />
                </div>

                <div className="field">
                  <div className="label-row">
                    <label htmlFor="basic">
                      Basic salary percentage
                    </label>
                    <strong>{basicPercent}%</strong>
                  </div>

                  <input
                    id="basic"
                    type="range"
                    min="30"
                    max="60"
                    value={basicPercent}
                    onChange={(e) =>
                      setBasicPercent(Number(e.target.value))
                    }
                  />

                  <div className="range-labels">
                    <span>30%</span>
                    <span>60%</span>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="pf-deduction">
                    Employee PF deduction (₹)
                  </label>
                  <input
                    id="pf-deduction"
                    type="number"
                    min="0"
                    value={pf}
                    onChange={(e) => setPf(e.target.value)}
                    placeholder="Enter PF deduction"
                  />
                </div>

                <div className="field">
                  <label htmlFor="professional-tax">
                    Professional tax (₹ / month)
                  </label>
                  <input
                    id="professional-tax"
                    type="number"
                    min="0"
                    value={professionalTax}
                    onChange={(e) =>
                      setProfessionalTax(e.target.value)
                    }
                    placeholder="Enter professional tax"
                  />
                </div>

                <div className="field">
                  <label htmlFor="other-deductions">
                    Other deductions (₹)
                  </label>
                  <input
                    id="other-deductions"
                    type="number"
                    min="0"
                    value={otherDeductions}
                    onChange={(e) =>
                      setOtherDeductions(e.target.value)
                    }
                    placeholder="Enter other deductions"
                  />
                </div>

                <p className="input-hint">
                  Edit the values to match your monthly payslip.
                </p>
              </div>

              <div className="result-panel">
                <div className="result-label">
                  YOUR ESTIMATED TAKE-HOME
                </div>

                <h3>
                  {money(inHand)}
                  <small> / month</small>
                </h3>

                <div className="result-divider" />

                <div className="result-row">
                  <span>Monthly gross salary</span>
                  <strong>{money(grossAmount)}</strong>
                </div>

                <div className="result-row">
                  <span>Employee PF</span>
                  <strong>- {money(pfAmount)}</strong>
                </div>

                <div className="result-row">
                  <span>Professional tax</span>
                  <strong>- {money(professionalTaxAmount)}</strong>
                </div>

                <div className="result-row">
                  <span>Other deductions</span>
                  <strong>- {money(otherDeductionsAmount)}</strong>
                </div>

                <div className="result-divider" />

                <div className="result-row final-row">
                  <span>Estimated in-hand salary</span>
                  <strong>{money(inHand)}</strong>
                </div>

                <div className="annual-box">
                  <span>Estimated annual take-home</span>
                  <strong>{money(inHand * 12)}</strong>
                </div>

                <p className="disclaimer">
                  Estimate only. Actual salary depends on your
                  employer's salary structure and applicable deductions.
                </p>
              </div>
            </div>
          </section>
        );

      case 'hra':
        return <HraCalculator />;

      case 'ctc':
        return <CtcCalculator />;

      case 'pf':
        return <PfCalculator />;

      case 'tax':
        return <TaxCalculator />;

      case 'gratuity':
        return <GratuityCalculator />;

      default:
        return null;
    }
  };

  return (
    <div className="app">
      {/* NAVIGATION */}
      <nav className="navbar">
        <a
          className="brand"
          href="#home"
          onClick={() => setActiveTool('salary')}
        >
          <span className="brand-icon">S</span>
          Salary<span>First</span>
          <small>INDIA</small>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#tools">Calculators</a>
          <a href="#about">About</a>
        </div>

        <button
          className="nav-button"
          onClick={() => openWorkspace('salary')}
        >
          Calculate Salary ↗
        </button>
      </nav>

      <main id="home">
        {/* HERO */}
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              ✦ YOUR PERSONAL SALARY TOOLKIT
            </div>

            <h1>
              Understand your salary.
              <br />
              <span>Take control of it.</span>
            </h1>

            <p>
              From your monthly in-hand salary to income tax,
              PF and gratuity — understand every part of your
              salary with simple tools made for India.
            </p>

            <button
              className="primary-button"
              onClick={() => openWorkspace('salary')}
            >
              Calculate my salary →
            </button>

            <div className="trust-note">
              ✓ Free to use &nbsp; ✓ No registration required
            </div>
          </div>

          <div className="hero-card">
            <div className="card-top">
              <span>YOUR SALARY SNAPSHOT</span>
              <span className="live-dot">● LIVE</span>
            </div>

            <p className="muted">
              Estimated monthly take-home
            </p>

            <h2>{money(inHand)}</h2>

            <div className="snapshot-row">
              <span>Monthly gross</span>
              <strong>{money(grossAmount)}</strong>
            </div>

            <div className="snapshot-row">
              <span>Total deductions</span>
              <strong className="red">
                {money(totalDeductions)}
              </strong>
            </div>

            <div className="snapshot-row">
              <span>Estimated basic salary</span>
              <strong>{money(basic)}</strong>
            </div>

            <div className="snapshot-row">
              <span>Illustrative HRA</span>
              <strong>{money(hra)}</strong>
            </div>

            <div className="snapshot-footer">
              <span>Updated instantly</span>
              <span>SalaryFirst India</span>
            </div>
          </div>
        </section>

        {/* CALCULATOR DASHBOARD */}
        <section className="tools-section" id="tools">
          <div className="section-heading">
            <div className="eyebrow">
              EXPLORE YOUR TOOLS
            </div>

            <h2>
              Everything about your{' '}
              <span>salary, simplified.</span>
            </h2>

            <p>
              Choose a calculator to get started. Clear answers,
              without complicated financial jargon.
            </p>
          </div>

          <div className="tools-grid">
            {tools.map((tool) => (
              <button
                key={tool.id}
                className={`tool-card ${
                  activeTool === tool.id ? 'active-tool' : ''
                }`}
                onClick={() => openWorkspace(tool.id)}
              >
                <span className="tool-icon">
                  {tool.icon}
                </span>

                <span className="tool-tag">
                  {tool.tag}
                </span>

                <h3>{tool.title}</h3>

                <p>{tool.description}</p>

                <span className="tool-action">
                  Open calculator →
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* SELECTED CALCULATOR WORKSPACE */}
        <section className="workspace-section" id="workspace">
          <div className="workspace-heading">
            <div>
              <div className="eyebrow">
                YOUR CALCULATOR WORKSPACE
              </div>

              <h2>
                {activeToolInfo?.icon} {activeToolInfo?.title}
              </h2>

              <p>{activeToolInfo?.description}</p>
            </div>

            <button
              className="back-tools-button"
              onClick={() =>
                document.getElementById('tools')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }
            >
              Explore tools ↑
            </button>
          </div>

          {renderCalculator()}
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">
          <div className="eyebrow">
            ABOUT SalaryFirst
          </div>

          <h2>
            Salary clarity for <span>everyone.</span>
          </h2>

          <p>
            SalaryFirst India aims to make salary calculations
            easier to understand. Explore salary breakdowns,
            tax estimates and employee benefits in one place.
          </p>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home">
          Salary<span>First</span>
          <small>INDIA</small>
        </a>

        <p>
          Making salary calculations simpler for everyone.
        </p>

        <span>
          © 2026 SalaryFirst India. All rights reserved.
        </span>
      </footer>

      {/* BACK TO TOP BUTTON */}
      {showBackToTop && (
        <button
          className="back-to-top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            })
          }
          aria-label="Back to top"
          title="Back to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default App;
