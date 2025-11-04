import React, { useState } from "react";

export default function Currency({ currency, characterId }) {
  if (!currency) return null;

  const [coins, setCoins] = useState({
    copper: currency.copper,
    silver: currency.silver,
    gold: currency.gold,
    platinum: currency.platinum
  });

  const changeValue = (coin, delta) => {
    setCoins(prev => ({
      ...prev,
      [coin]: Math.max(0, prev[coin] + delta)
    }));
  };

  return (
    <div className="currency-section">
      <h4 className="currency-title">Currency</h4>
      <form action="/save_currency" method="post" className="currency-form">
        <input type="hidden" name="id" value={currency.id} />
        <input type="hidden" name="email" value={currency.email} />
        <input type="hidden" name="name" value={currency.name} />

        {["copper", "silver", "gold", "platinum"].map((coin) => (
          <div key={coin} className={`currency-row currency-${coin}`}>
            <label className="currency-label">
              {coin.charAt(0).toUpperCase() + coin.slice(1)}:
            </label>
            <button
              type="button"
              className="currency-decrease-btn"
              onClick={() => changeValue(coin, -1)}
            >-</button>
            <input
              type="number"
              name={coin}
              className="currency-input"
              value={coins[coin]}
              min="0"
              onChange={(e) =>
                setCoins({ ...coins, [coin]: parseInt(e.target.value) || 0 })
              }
            />
            <button
              type="button"
              className="currency-increase-btn"
              onClick={() => changeValue(coin, 1)}
            >+</button>
          </div>
        ))}

        <button type="submit" className="currency-save-btn">Save Currency</button>
      </form>
    </div>
  );
}