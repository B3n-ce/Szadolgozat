import React from "react";

export default function Main() {
  return (
    <div className="pricing-page">
      <h1 className="pricing-title">Pricing</h1>

      <div className="pricing-grid">

        <section className="plan-card plan-free">
          <div className="plan-header">
            <h2 className="plan-name">Free</h2>
            <div className="plan-price">€0<span>/mo</span></div>
          </div>

          <ul className="plan-features">
            <li className="plan-feature">Character creation (up to 3 characters)</li>
            <li className="plan-feature">Campaign room creation (up to 5 rooms)</li>
            <li className="plan-feature">Limited equipment slots</li>
          </ul>

          <button type="button" className="plan-cta plan-cta-free">
            Stay Free
          </button>
        </section>

        <section className="plan-card plan-paid">
          <div className="plan-header">
            <h2 className="plan-name">Paid</h2>
            <div className="plan-price">€4.99<span>/mo</span></div>
          </div>

          <ul className="plan-features">
            <li className="plan-feature">Unlimited characters & rooms</li>
            <li className="plan-feature">Option to change password</li>
            <li className="plan-feature">More character & profile icons</li>
            <li className="plan-feature">More equipment slots</li>
          </ul>

          <button type="button" className="plan-cta plan-cta-paid">
            Go Paid
          </button>
        </section>
      </div>
    </div>
  );
}